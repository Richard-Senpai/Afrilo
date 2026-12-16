"use client";

/**
 * SearchOverlay — accessible quick-search modal for jumping straight into filtered shop results.
 */

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { Modal, Button } from "@/components/ui";

const QUICK_TERMS = ["Adire", "Mudcloth", "Batik", "Coats", "Tailored Sets", "All Ages"];

export interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    onClose();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Search Afrilo" size="md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative flex items-center">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 h-4 w-4 text-black/50"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search adire coats, mudcloth tailoring, batik..."
            autoFocus
            className="min-h-12 w-full rounded-[var(--radius-control)] border border-muted-rose bg-white py-3 pr-4 pl-11 text-sm text-black placeholder:text-black/45 focus:border-burgundy focus:outline-none"
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary">
            Search Collection
          </Button>
        </div>
      </form>

      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-black/55">
          Popular Searches
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_TERMS.map((term) => (
            <Link
              key={term}
              href={`/shop?q=${encodeURIComponent(term)}`}
              onClick={onClose}
              className="rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-blush/60 px-3.5 py-1.5 text-xs font-medium text-burgundy transition-colors hover:border-muted-rose hover:bg-blush"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>
    </Modal>
  );
}
