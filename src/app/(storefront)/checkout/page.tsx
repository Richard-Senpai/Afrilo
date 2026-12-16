import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <PhasePlaceholder
      phase="Coming in Phase 3 — Auth, Cart & Checkout"
      title="Checkout (Paystack TEST Mode)"
      description="Account-gated checkout preserving your guest bag and processing Naira (₦) orders via Paystack TEST mode will be implemented in Phase 3."
    />
  );
}
