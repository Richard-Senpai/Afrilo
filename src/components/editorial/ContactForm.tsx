"use client";

/**
 * ContactForm — accessible validated client-care inquiry form for /contact.
 */

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button, Input, Select } from "@/components/ui";

const TOPIC_OPTIONS = [
  { label: "Sizing & Fit Advice", value: "sizing" },
  { label: "Order or Delivery Inquiry", value: "order" },
  { label: "Bespoke / Family Coordination", value: "bespoke" },
  { label: "Returns & Exchanges", value: "returns" },
  { label: "Press & Partnerships", value: "press" },
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("sizing");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 10) {
      setError("Please fill in your name, a valid email, and a short message.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] bg-blush p-8">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-burgundy text-blush">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="font-heading text-2xl font-bold text-burgundy">
          Message received by our atelier
        </h2>
        <p className="text-sm leading-relaxed text-black/75">
          Thank you, {name}. Our Lagos client care team replies to every inquiry
          within one business day at <strong>{email}</strong>.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Amara Okafor"
          required
        />
        <Input
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </div>

      <Select
        label="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        options={TOPIC_OPTIONS}
      />

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-message"
          className="text-xs font-medium uppercase tracking-[0.12em] text-black/80"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the piece, measurements, or delivery timeline you need help with..."
          className="w-full rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-white p-4 text-sm text-black placeholder:text-black/45 transition-colors hover:border-muted-rose focus:border-burgundy focus:outline-none"
        />
      </div>

      {error && <p className="text-xs font-medium text-burgundy">{error}</p>}

      <Button type="submit" variant="primary" size="lg">
        Send Inquiry
      </Button>
    </form>
  );
}
