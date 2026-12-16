"use client";

/**
 * AccountShell — editorial customer dashboard navigation & sign-out wrapper.
 */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, LayoutDashboard, LogOut, MapPin, Package, User } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils/cn";

const ACCOUNT_LINKS = [
  { label: "Overview", href: "/account", icon: LayoutDashboard },
  { label: "Orders", href: "/account/orders", icon: Package },
  { label: "Saved Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Wishlist", href: "/account/wishlist", icon: Heart },
  { label: "Profile", href: "/account/profile", icon: User },
];

export interface AccountShellProps {
  userName: string;
  userEmail: string;
  children: ReactNode;
}

export function AccountShell({
  userName,
  userEmail,
  children,
}: AccountShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="py-10 lg:py-16">
      <Container>
        <header className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-rose">
              My Account
            </p>
            <h1 className="mt-2 font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
              {userName || "Welcome to Afrilo"}
            </h1>
            <p className="mt-1 text-sm text-black/65">{userEmail}</p>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex min-h-10 w-fit cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border border-muted-rose px-4 text-xs font-medium text-burgundy transition-colors hover:bg-blush"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
            Sign Out
          </button>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav
              aria-label="Customer dashboard"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {ACCOUNT_LINKS.map(({ label, href, icon: Icon }) => {
                const active =
                  href === "/account"
                    ? pathname === "/account"
                    : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "inline-flex min-h-11 shrink-0 items-center gap-3 rounded-[var(--radius-control)] px-4 text-sm font-medium transition-colors",
                      active
                        ? "bg-burgundy text-blush"
                        : "border border-[var(--border-subtle)] bg-white text-black/80 hover:border-muted-rose hover:bg-blush hover:text-burgundy lg:border-transparent"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>

          <div className="lg:col-span-9">{children}</div>
        </div>
      </Container>
    </div>
  );
}
