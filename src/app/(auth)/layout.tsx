/**
 * Editorial centered layout for authentication routes (/login, /signup, /forgot-password, /reset-password).
 */

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SITE_CONFIG } from "@/config/site";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-blush">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-burgundy hover:text-black"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </Link>
        <Link href="/" aria-label="Afrilo Home">
          <BrandLogo variant="burgundy" layout="lockup" size="sm" />
        </Link>
        <div className="w-20" aria-hidden="true" />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-md rounded-[var(--radius-editorial)] border border-[var(--border-subtle)] bg-white p-7 shadow-[var(--shadow-soft)] sm:p-10">
          {children}
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-burgundy/75">
        {SITE_CONFIG.brandLine} · {SITE_CONFIG.tagline}
      </footer>
    </div>
  );
}
