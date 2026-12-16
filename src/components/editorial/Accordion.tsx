"use client";

/**
 * Accordion — reusable accessible disclosure list for Product Details and FAQ pages.
 */

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex min-h-13 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-heading text-base font-bold text-black transition-colors hover:text-burgundy"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-muted-rose transition-transform duration-200",
                  isOpen && "rotate-180 text-burgundy"
                )}
                strokeWidth={1.75}
              />
            </button>
            {isOpen && (
              <div className="pb-5 text-sm leading-relaxed text-black/75">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
