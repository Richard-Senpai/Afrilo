"use client";

/**
 * Modal — accessible centered dialog for Search overlay, confirmations, and quick-views.
 */

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 pt-16 sm:items-center sm:pt-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={onClose}
        className="fixed inset-0 bg-[var(--surface-overlay)]"
      />

      <div
        className={cn(
          "relative z-10 w-full rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8",
          size === "sm" && "max-w-md",
          size === "md" && "max-w-xl",
          size === "lg" && "max-w-3xl"
        )}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-heading text-xl font-bold text-burgundy">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-control)] text-black transition-colors hover:bg-blush hover:text-burgundy"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
