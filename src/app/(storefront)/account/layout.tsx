/**
 * Protected Customer Dashboard layout (/account/*).
 * Enforces server-side authentication via authGuard; guests are redirected to /login?next=/account.
 */

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { authGuard } from "@/lib/auth";
import { AccountShell } from "@/components/account/AccountShell";

export const dynamic = "force-dynamic";

export default async function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await authGuard.getCurrentSession();
  if (!session) {
    redirect("/login?next=/account");
  }

  return (
    <AccountShell
      userName={session.profile?.fullName || session.email}
      userEmail={session.email}
    >
      {children}
    </AccountShell>
  );
}
