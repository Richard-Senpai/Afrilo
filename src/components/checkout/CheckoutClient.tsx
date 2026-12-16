"use client";

/**
 * CheckoutClient — authenticated NGN checkout flow with saved-address picker,
 * delivery options, order summary, and Paystack TEST-mode handoff.
 */

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import type { SavedAddress } from "@/types";
import {
  DELIVERY_OPTIONS,
  calculateShippingNgn,
  type DeliveryMethodId,
} from "@/config/shipping";
import { Badge, Button, Input, buttonClasses } from "@/components/ui";
import { useCart } from "@/hooks/useCart";
import { formatNaira } from "@/lib/utils/currency";
import { cn } from "@/lib/utils/cn";

export interface CheckoutClientProps {
  userEmail: string;
  userFullName: string;
  savedAddresses: SavedAddress[];
  initialPaymentError?: string;
}

export function CheckoutClient({
  userEmail,
  userFullName,
  savedAddresses,
  initialPaymentError,
}: CheckoutClientProps) {
  const { items, subtotal } = useCart();

  const defaultSaved =
    savedAddresses.find((a) => a.isDefault) ?? savedAddresses[0];

  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    defaultSaved ? defaultSaved.id : "new"
  );
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethodId>("lagos");
  const [saveAddress, setSaveAddress] = useState(savedAddresses.length === 0);

  const [form, setForm] = useState({
    fullName: defaultSaved?.fullName ?? userFullName ?? "",
    phone: defaultSaved?.phone ?? "",
    line1: defaultSaved?.line1 ?? "",
    line2: defaultSaved?.line2 ?? "",
    city: defaultSaved?.city ?? "Lagos",
    state: defaultSaved?.state ?? "Lagos",
    country: defaultSaved?.country ?? "Nigeria",
    postalCode: defaultSaved?.postalCode ?? "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(
    initialPaymentError ?? null
  );

  const selectSavedAddress = (addr: SavedAddress) => {
    setSelectedAddressId(addr.id);
    setForm({
      fullName: addr.fullName,
      phone: addr.phone,
      line1: addr.line1,
      line2: addr.line2 ?? "",
      city: addr.city,
      state: addr.state,
      country: addr.country,
      postalCode: addr.postalCode ?? "",
    });
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[var(--radius-editorial)] bg-blush/50 px-6 py-20 text-center">
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          Your bag is empty
        </h2>
        <p className="mt-2 max-w-md text-sm text-black/70">
          Add pieces from our collection before checking out.
        </p>
        <Link
          href="/shop"
          className={buttonClasses({ variant: "primary", className: "mt-6" })}
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const shippingNgn = calculateShippingNgn(deliveryMethod, subtotal);
  const totalNgn = subtotal + shippingNgn;

  const handlePaystackCheckout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deliveryMethod,
          shippingAddress: form,
          saveAddress: selectedAddressId === "new" ? saveAddress : false,
          items: items.map((i) => ({
            productId: i.productId,
            variantId: i.variantId,
            slug: i.slug,
            size: i.size,
            color: i.color,
            quantity: i.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        authorizationUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.authorizationUrl) {
        setError(data.error ?? "Unable to initialize Paystack checkout.");
        setSubmitting(false);
        return;
      }

      window.location.assign(data.authorizationUrl);
    } catch {
      setError("Network error while connecting to Paystack. Please retry.");
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handlePaystackCheckout}
      className="grid items-start gap-10 lg:grid-cols-12"
    >
      {/* Left: Address & Delivery */}
      <div className="flex flex-col gap-8 lg:col-span-7">
        {error && (
          <div
            role="alert"
            className="rounded-[var(--radius-control)] border border-burgundy bg-blush px-5 py-4 text-sm font-medium text-burgundy"
          >
            {error}
          </div>
        )}

        {/* 1. Account Identity */}
        <section className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-rose">
            1. Account
          </p>
          <p className="mt-2 text-sm text-black/80">
            Checking out as <strong className="text-burgundy">{userEmail}</strong>
          </p>
        </section>

        {/* 2. Delivery Address */}
        <section className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-rose">
            2. Delivery Address
          </p>

          {savedAddresses.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {savedAddresses.map((addr) => {
                const active = selectedAddressId === addr.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => selectSavedAddress(addr)}
                    className={cn(
                      "cursor-pointer rounded-[var(--radius-control)] border p-4 text-left transition-colors",
                      active
                        ? "border-burgundy bg-blush/60"
                        : "border-[var(--border-subtle)] bg-white hover:border-muted-rose"
                    )}
                  >
                    <p className="font-heading text-sm font-bold text-burgundy">
                      {addr.label}
                    </p>
                    <p className="mt-1 text-xs text-black/70">
                      {addr.fullName} · {addr.line1}, {addr.city}
                    </p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedAddressId("new")}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-control)] border p-4 text-left transition-colors",
                  selectedAddressId === "new"
                    ? "border-burgundy bg-blush/60"
                    : "border-[var(--border-subtle)] bg-white hover:border-muted-rose"
                )}
              >
                <p className="font-heading text-sm font-bold text-burgundy">
                  + Use a new address
                </p>
                <p className="mt-1 text-xs text-black/65">
                  Enter a different Lagos, nationwide, or international address.
                </p>
              </button>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Recipient Full Name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+234 800 000 0000"
              required
            />
          </div>

          <Input
            label="Street Address"
            value={form.line1}
            onChange={(e) => setForm({ ...form, line1: e.target.value })}
            required
          />
          <Input
            label="Apartment / Landmark (Optional)"
            value={form.line2}
            onChange={(e) => setForm({ ...form, line2: e.target.value })}
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
            />
            <Input
              label="State"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              required
            />
            <Input
              label="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              required
            />
          </div>

          {selectedAddressId === "new" && (
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-black/80">
              <input
                type="checkbox"
                checked={saveAddress}
                onChange={(e) => setSaveAddress(e.target.checked)}
                className="h-4 w-4 accent-[#7C031D]"
              />
              Save this address to my Afrilo account
            </label>
          )}
        </section>

        {/* 3. Delivery Option */}
        <section className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-rose">
            3. Delivery Option
          </p>

          <div className="flex flex-col gap-3">
            {DELIVERY_OPTIONS.map((option) => {
              const active = deliveryMethod === option.id;
              const fee = calculateShippingNgn(option.id, subtotal);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDeliveryMethod(option.id)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-4 rounded-[var(--radius-control)] border p-4 text-left transition-colors",
                    active
                      ? "border-burgundy bg-blush/60"
                      : "border-[var(--border-subtle)] bg-white hover:border-muted-rose"
                  )}
                >
                  <div>
                    <p className="font-heading text-sm font-bold text-burgundy">
                      {option.label}
                    </p>
                    <p className="mt-0.5 text-xs text-black/65">
                      {option.timeline} · Free over{" "}
                      {formatNaira(option.freeThresholdNgn)}
                    </p>
                  </div>
                  <span className="font-heading text-sm font-bold text-black">
                    {fee === 0 ? "Complimentary" : formatNaira(fee)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Right: Order Summary & Paystack CTA */}
      <aside className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 lg:sticky lg:top-24 lg:col-span-5 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-burgundy">
            Order Summary
          </h2>
          <Badge variant="outline">Paystack TEST</Badge>
        </div>

        <ul className="divide-y divide-[var(--border-subtle)]">
          {items.map((item) => (
            <li key={item.variantKey} className="flex items-center gap-3 py-3">
              <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-blush">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-heading text-xs font-bold text-black">
                  {item.title}
                </p>
                <p className="text-[11px] text-black/60">
                  {item.size} · {item.color} · Qty {item.quantity}
                </p>
              </div>
              <span className="text-xs font-semibold text-burgundy">
                {formatNaira(item.unitPriceNgn * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="flex flex-col gap-2 border-y border-[var(--border-subtle)] py-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-black/65">Subtotal</dt>
            <dd>{formatNaira(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-black/65">Delivery</dt>
            <dd>
              {shippingNgn === 0 ? "Complimentary" : formatNaira(shippingNgn)}
            </dd>
          </div>
          <div className="mt-2 flex justify-between font-heading text-lg font-extrabold text-burgundy">
            <dt>Total (NGN)</dt>
            <dd>{formatNaira(totalNgn)}</dd>
          </div>
        </dl>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={submitting}
        >
          <Lock className="h-4 w-4" />
          Pay {formatNaira(totalNgn)} with Paystack
        </Button>

        <div className="flex items-start gap-2 rounded-[var(--radius-control)] bg-blush/55 p-3.5 text-[11px] leading-relaxed text-black/75">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
          <p>
            Processed in <strong>Paystack TEST mode (NGN)</strong>. Every payment
            is verified server-side via Paystack API &amp; signed webhook before
            your order is created and inventory is reserved.
          </p>
        </div>
      </aside>
    </form>
  );
}
