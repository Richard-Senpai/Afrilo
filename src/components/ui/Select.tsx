/**
 * Select — accessible native dropdown styled with Afrilo design tokens.
 */

import { forwardRef, useId, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, options, error, id, className, ...props },
  ref
) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-medium uppercase tracking-[0.12em] text-black/80"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error) || undefined}
          className={cn(
            "min-h-11 w-full appearance-none rounded-[var(--radius-control)] border bg-white py-2.5 pr-10 pl-4 text-sm text-black",
            "transition-colors duration-200 focus:border-burgundy focus:outline-none",
            error
              ? "border-burgundy"
              : "border-[var(--border-subtle)] hover:border-muted-rose",
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-black/60"
        />
      </div>
      {error && <p className="text-xs font-medium text-burgundy">{error}</p>}
    </div>
  );
});
