/**
 * Checkout & Payment Finalization Service.
 *
 * Security model:
 * - Never trusts client payment status or client prices.
 * - Verifies transactions directly against Paystack API server-side.
 * - Verifies webhook authenticity via HMAC-SHA512 + timingSafeEqual.
 * - Calls Postgres RPC `finalize_paid_order` (row-locked stock decrement)
 *   so orders are created ONLY after verified payment with zero overselling.
 * - Sends order confirmation email via Resend exactly once per order.
 */

import crypto from "node:crypto";
import { getServerEnv } from "@/config/env";
import { createSupabaseServiceClient, supabaseOrderRepository } from "@/lib/db";
import { getEmailProvider } from "@/lib/email";
import { getPaymentGateway } from "@/lib/payments";
import type { Order } from "@/types";

export interface FinalizeResult {
  verified: boolean;
  orderId?: string;
  orderNumber?: string;
  alreadyProcessed?: boolean;
  order?: Order | null;
  error?: string;
}

export function verifyPaystackWebhookSignature(
  rawBody: string,
  signatureHeader: string | null
): boolean {
  const { paystackWebhookSecret } = getServerEnv();
  if (!paystackWebhookSecret || !signatureHeader) return false;

  const expected = crypto
    .createHmac("sha512", paystackWebhookSecret)
    .update(rawBody)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const receivedBuf = Buffer.from(signatureHeader, "utf8");
  if (expectedBuf.length !== receivedBuf.length) return false;

  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

export async function verifyAndFinalizeOrder(
  reference: string
): Promise<FinalizeResult> {
  if (!reference || reference.length < 6) {
    return { verified: false, error: "Invalid payment reference." };
  }

  const gateway = getPaymentGateway();
  const verification = await gateway.verifyTransaction(reference);

  if (verification.status !== "success") {
    return {
      verified: false,
      error: `Payment not completed (status: ${verification.rawStatus ?? verification.status}).`,
    };
  }

  const supabase = createSupabaseServiceClient();

  const { data: rpcRows, error: rpcError } = await supabase.rpc(
    "finalize_paid_order",
    {
      p_reference: reference,
      p_verified_amount_ngn: Math.round(verification.amountNgn),
    }
  );

  if (rpcError) {
    return { verified: false, error: rpcError.message };
  }

  const row = Array.isArray(rpcRows) ? rpcRows[0] : rpcRows;
  if (!row?.order_id) {
    return { verified: false, error: "Could not finalize order." };
  }

  const orderId = row.order_id as string;
  const orderNumber = row.order_number as string;
  const alreadyProcessed = Boolean(row.already_processed);

  const order = await supabaseOrderRepository.getByIdWithServiceRole(orderId);

  // Send confirmation email exactly once when newly created
  if (!alreadyProcessed && order) {
    const { data: pending } = await supabase
      .from("pending_checkouts")
      .select("email")
      .eq("reference", reference)
      .maybeSingle();

    const recipientEmail = pending?.email as string | undefined;
    if (recipientEmail) {
      const emailResult = await getEmailProvider().sendOrderConfirmation(
        recipientEmail,
        order
      );
      if (emailResult.sent) {
        await supabase
          .from("orders")
          .update({ email_sent_at: new Date().toISOString() })
          .eq("id", orderId);
      }
    }
  }

  return {
    verified: true,
    orderId,
    orderNumber,
    alreadyProcessed,
    order,
  };
}
