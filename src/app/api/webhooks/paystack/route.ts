/**
 * Paystack Webhook Endpoint (POST /api/webhooks/paystack).
 * Strictly validates HMAC-SHA512 signature (`x-paystack-signature`) before
 * idempotently verifying and finalizing paid orders.
 */

import { NextResponse } from "next/server";
import {
  verifyAndFinalizeOrder,
  verifyPaystackWebhookSignature,
} from "@/services/checkout-service";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-paystack-signature");

  if (!verifyPaystackWebhookSignature(rawBody, signature)) {
    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 401 }
    );
  }

  let payload: { event?: string; data?: { reference?: string } };
  try {
    payload = JSON.parse(rawBody) as {
      event?: string;
      data?: { reference?: string };
    };
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (payload.event === "charge.success" && payload.data?.reference) {
    const result = await verifyAndFinalizeOrder(payload.data.reference);
    if (!result.verified) {
      return NextResponse.json(
        { error: result.error ?? "Verification failed." },
        { status: 422 }
      );
    }
  }

  return NextResponse.json({ received: true });
}
