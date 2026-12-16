/**
 * Paystack Browser Redirect Callback (GET /api/payments/paystack/callback?reference=...).
 * Verifies the transaction server-side against Paystack API before creating any order.
 */

import { NextResponse, type NextRequest } from "next/server";
import { verifyAndFinalizeOrder } from "@/services/checkout-service";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const reference =
    searchParams.get("reference") ?? searchParams.get("trxref") ?? "";

  if (!reference) {
    return NextResponse.redirect(
      `${origin}/checkout?paymentError=missing_reference`
    );
  }

  try {
    const result = await verifyAndFinalizeOrder(reference);
    if (!result.verified || !result.orderId) {
      return NextResponse.redirect(
        `${origin}/checkout?paymentError=${encodeURIComponent(result.error ?? "verification_failed")}`
      );
    }

    return NextResponse.redirect(
      `${origin}/checkout/confirmation?ref=${encodeURIComponent(reference)}`
    );
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Unable to verify payment.";
    return NextResponse.redirect(
      `${origin}/checkout?paymentError=${encodeURIComponent(msg)}`
    );
  }
}
