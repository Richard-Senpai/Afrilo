"use client";

/**
 * ProfileForm — customer profile editor (full name & phone; role is immutable via RLS).
 */

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import type { UserProfile } from "@/types";
import { Button, Input } from "@/components/ui";

export function ProfileForm({ profile }: { profile: UserProfile }) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);

    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Failed to update profile.");
      } else {
        setSaved(true);
      }
    } catch {
      setError("Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-xl flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 sm:p-8"
    >
      <div>
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          Profile Details
        </h2>
        <p className="mt-1 text-sm text-black/65">
          Keep your name and phone number up to date for Lagos and nationwide courier updates.
        </p>
      </div>

      <Input label="Email Address" value={profile.email} disabled />
      <Input
        label="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        required
      />
      <Input
        label="Phone Number"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+234 800 000 0000"
      />

      {error && <p className="text-xs font-medium text-burgundy">{error}</p>}
      {saved && (
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy">
          <Check className="h-4 w-4" />
          Profile updated successfully.
        </p>
      )}

      <div>
        <Button type="submit" variant="primary" isLoading={saving}>
          Save Changes
        </Button>
      </div>
    </form>
  );
}
