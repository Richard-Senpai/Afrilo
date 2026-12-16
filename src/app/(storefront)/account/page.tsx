import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata = { title: "My Account" };

export default function AccountPage() {
  return (
    <PhasePlaceholder
      phase="Coming in Phase 3 — Auth, Cart & Checkout"
      title="Customer Dashboard"
      description="Sign in to view your orders, manage saved delivery addresses, sync your wishlist, and update your profile—protected by Supabase Row Level Security."
    />
  );
}
