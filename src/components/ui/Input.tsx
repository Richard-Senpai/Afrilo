/**
 * Input — accessible form input with label, helper/error text, and muted-rose border states.
 */

import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, helperText, error, id, className, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium uppercase tracking-[0.12em] text-black/80"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error || helperText ? messageId : undefined}
        className={cn(
          "min-h-11 w-full rounded-[var(--radius-control)] border bg-white px-4 py-2.5 text-sm text-black",
          "placeholder:text-black/45 transition-colors duration-200",
          "focus:border-burgundy focus:outline-none",
          error
            ? "border-burgundy"
            : "border-[var(--border-subtle)] hover:border-muted-rose",
          className
        )}
        {...props}
      />
      {(error || helperText) && (
        <p
          id={messageId}
          className={cn(
            "text-xs",
            error ? "font-medium text-burgundy" : "text-black/60"
          )}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
});
