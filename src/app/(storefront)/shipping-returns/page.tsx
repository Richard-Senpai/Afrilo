/**
 * Shipping & Returns Page (/shipping-returns) — Delivery tiers (NGN) and 14-day return policy.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { Container, buttonClasses } from "@/components/ui";
import { formatNaira } from "@/lib/utils/currency";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "Lagos, nationwide Nigeria, and international shipping timelines plus Afrilo's 14-day return and exchange policy.",
};

const SHIPPING_TIERS = [
  {
    region: "Lagos Express",
    timeline: "1 – 2 business days",
    rate: formatNaira(5000),
    complimentary: `Free on orders over ${formatNaira(150000)}`,
  },
  {
    region: "Nationwide Nigeria",
    timeline: "2 – 4 business days",
    rate: formatNaira(9500),
    complimentary: `Free on orders over ${formatNaira(220000)}`,
  },
  {
    region: "International (DHL Express)",
    timeline: "4 – 7 business days",
    rate: formatNaira(48000),
    complimentary: `Free on orders over ${formatNaira(450000)}`,
  },
];

export default function ShippingReturnsPage() {
  return (
    <div className="py-12 lg:py-20">
      <Container size="narrow" className="flex flex-col gap-14">
        <header className="border-b border-[var(--border-subtle)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
            Client Care
          </p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-burgundy sm:text-5xl">
            Shipping &amp; Returns
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-black/70 sm:text-base">
            Every Afrilo order is steamed, tissue-wrapped in breathable garment
            bags, and dispatched from our Lagos atelier with full tracking.
          </p>
        </header>

        {/* Delivery Tiers */}
        <section className="flex flex-col gap-5">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            Delivery Timelines &amp; Rates
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {SHIPPING_TIERS.map((tier) => (
              <div
                key={tier.region}
                className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] p-6"
              >
                <div>
                  <h3 className="font-heading text-lg font-bold text-burgundy">
                    {tier.region}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-black/55">
                    {tier.timeline}
                  </p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-black">
                    {tier.rate}
                  </p>
                  <p className="mt-1 text-xs text-burgundy">
                    {tier.complimentary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Returns & Exchanges */}
        <section className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-blush p-8">
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            14-Day Returns &amp; Complimentary Size Exchanges
          </h2>
          <ul className="flex list-disc flex-col gap-2.5 pl-5 text-sm leading-relaxed text-black/80">
            <li>
              Unworn, unwashed pieces with original Afrilo tags attached may be
              returned or exchanged within <strong>14 days</strong> of delivery.
            </li>
            <li>
              Size exchanges within Lagos are collected and redelivered at no
              extra charge.
            </li>
            <li>
              Refunds are processed back to your original Paystack payment
              method within 3–5 business days after atelier inspection.
            </li>
            <li>
              Custom hemmed or bespoke monogrammed garments are final sale
              unless faulty.
            </li>
          </ul>
          <div className="pt-2">
            <Link
              href="/contact"
              className={buttonClasses({ variant: "primary" })}
            >
              Start a Return or Exchange
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
