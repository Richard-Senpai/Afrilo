"use client";

/**
 * AddressManager — customer CRUD interface for saved shipping addresses.
 */

import { useState, type FormEvent } from "react";
import { MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import type { SavedAddress } from "@/types";
import { Badge, Button, Input } from "@/components/ui";

const EMPTY_FORM = {
  label: "Home",
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "Lagos",
  country: "Nigeria",
  postalCode: "",
  isDefault: false,
};

export function AddressManager({
  initialAddresses,
}: {
  initialAddresses: SavedAddress[];
}) {
  const [addresses, setAddresses] = useState<SavedAddress[]>(initialAddresses);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, isDefault: addresses.length === 0 });
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (addr: SavedAddress) => {
    setEditingId(addr.id);
    setForm({
      label: addr.label,
      fullName: addr.fullName,
      phone: addr.phone,
      line1: addr.line1,
      line2: addr.line2 ?? "",
      city: addr.city,
      state: addr.state,
      country: addr.country,
      postalCode: addr.postalCode ?? "",
      isDefault: addr.isDefault,
    });
    setError(null);
    setFormOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const endpoint = editingId
        ? `/api/account/addresses/${editingId}`
        : "/api/account/addresses";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        address?: SavedAddress;
        error?: string;
      };

      if (!res.ok || !data.address) {
        setError(data.error ?? "Could not save address.");
        setSaving(false);
        return;
      }

      const saved = data.address;
      setAddresses((prev) => {
        const normalized = saved.isDefault
          ? prev.map((a) => ({ ...a, isDefault: false }))
          : prev;
        if (editingId) {
          return normalized.map((a) => (a.id === editingId ? saved : a));
        }
        return [saved, ...normalized];
      });
      setFormOpen(false);
      setEditingId(null);
    } catch {
      setError("Network error while saving address.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/account/addresses/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-burgundy">
            Saved Addresses
          </h2>
          <p className="mt-1 text-sm text-black/65">
            Select a saved address at checkout for faster Lagos, nationwide, or
            international delivery.
          </p>
        </div>
        {!formOpen && (
          <Button variant="primary" size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Add Address
          </Button>
        )}
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-muted-rose bg-blush/35 p-6"
        >
          <h3 className="font-heading text-lg font-bold text-burgundy">
            {editingId ? "Edit Address" : "New Delivery Address"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Label"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              placeholder="Home, Office..."
              required
            />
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
            <Input
              label="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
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
              label="Postal Code (Optional)"
              value={form.postalCode}
              onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-black/80">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) =>
                setForm({ ...form, isDefault: e.target.checked })
              }
              className="h-4 w-4 accent-[#7C031D]"
            />
            Set as default delivery address
          </label>

          {error && <p className="text-xs font-medium text-burgundy">{error}</p>}

          <div className="flex flex-wrap gap-3 pt-1">
            <Button type="submit" variant="primary" isLoading={saving}>
              {editingId ? "Update Address" : "Save Address"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {addresses.length === 0 && !formOpen ? (
        <div className="flex flex-col items-center rounded-[var(--radius-card)] bg-blush/45 px-6 py-14 text-center">
          <MapPin className="mb-3 h-7 w-7 text-burgundy" strokeWidth={1.6} />
          <p className="font-heading text-lg font-bold text-burgundy">
            No saved addresses yet
          </p>
          <p className="mt-1 text-sm text-black/65">
            Add a delivery address now or save one during your first checkout.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-heading text-base font-bold text-burgundy">
                    {addr.label}
                  </span>
                  {addr.isDefault && <Badge variant="blush">Default</Badge>}
                </div>
                <p className="text-sm font-medium text-black">{addr.fullName}</p>
                <p className="mt-1 text-xs leading-relaxed text-black/70">
                  {addr.line1}
                  {addr.line2 ? `, ${addr.line2}` : ""}
                  <br />
                  {addr.city}, {addr.state}, {addr.country}
                  {addr.postalCode ? ` ${addr.postalCode}` : ""}
                  <br />
                  {addr.phone}
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(addr)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-burgundy hover:text-black"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(addr.id)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-black/60 hover:text-burgundy"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
