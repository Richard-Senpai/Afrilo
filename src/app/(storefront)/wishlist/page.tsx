import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <PhasePlaceholder
      phase="Coming in Phase 2 — Storefront"
      title="Saved Pieces"
      description="Your saved wishlist items—persisted locally for guests and synced to Supabase for signed-in customers—will be completed in Phases 2 & 3."
    />
  );
}
