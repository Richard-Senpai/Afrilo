/**
 * Footer — editorial burgundy surface with blush brand logo, navigation columns,
 * and brand heritage statement.
 */

import Link from "next/link";
import { Container } from "@/components/ui";
import { BrandLogo } from "./BrandLogo";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-burgundy pb-24 text-blush md:pb-12">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column — Blush logo on Burgundy */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Link href="/" aria-label="Afrilo Home" className="w-fit">
              <BrandLogo variant="blush" layout="lockup" size="lg" />
            </Link>
            <p className="font-heading text-xl font-bold text-white">
              {SITE_CONFIG.brandLine}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-blush/85">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-blush/70">
              {SITE_CONFIG.contact.location} · {SITE_CONFIG.contact.email}
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
                  {col.title}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-blush/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-muted-rose/40 pt-8 text-xs text-blush/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.displayName}. All rights reserved.
          </p>
          <p className="tracking-[0.06em]">
            Crafted in Nigeria · Prices in NGN ({SITE_CONFIG.currency.symbol})
          </p>
        </div>
      </Container>
    </footer>
  );
}
