/**
 * Paystack (NGN) PaymentGateway adapter.
 * Strictly enforces TEST mode (`sk_test_...`) unless NEXT_PUBLIC_PAYSTACK_MODE="live"
 * is explicitly configured by the owner.
 */

import { getServerEnv } from "@/config/env";
import { koboToNaira, nairaToKobo } from "@/lib/utils/currency";
import type {
  PaymentGateway,
  PaymentInitInput,
  PaymentInitResult,
  PaymentMode,
  PaymentVerifyResult,
} from "./interface";

const PAYSTACK_API_BASE = "https://api.paystack.co";

export class PaystackGateway implements PaymentGateway {
  readonly providerName = "paystack";
  readonly mode: PaymentMode;

  constructor() {
    this.mode = getServerEnv().paystackMode;
  }

  private getValidatedSecretKey(): string {
    const { paystackSecretKey, paystackMode } = getServerEnv();
    if (!paystackSecretKey) {
      throw new Error(
        "Paystack secret key is missing. Add PAYSTACK_SECRET_KEY in .env.local."
      );
    }
    if (paystackMode === "test" && !paystackSecretKey.startsWith("sk_test_")) {
      throw new Error(
        "Paystack is locked to TEST mode. Provide an sk_test_ key in .env.local."
      );
    }
    return paystackSecretKey;
  }

  async initializeTransaction(
    input: PaymentInitInput
  ): Promise<PaymentInitResult> {
    const secretKey = this.getValidatedSecretKey();
    const response = await fetch(`${PAYSTACK_API_BASE}/transaction/initialize`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: input.email,
        amount: nairaToKobo(input.amountNgn),
        currency: "NGN",
        reference: input.reference,
        callback_url: input.callbackUrl,
        metadata: {
          ...input.metadata,
          mode: this.mode,
        },
      }),
    });

    const payload = (await response.json()) as {
      status: boolean;
      message?: string;
      data?: { authorization_url: string; access_code: string; reference: string };
    };

    if (!response.ok || !payload.status || !payload.data) {
      throw new Error(payload.message ?? "Failed to initialize Paystack transaction.");
    }

    return {
      provider: this.providerName,
      mode: this.mode,
      reference: payload.data.reference,
      authorizationUrl: payload.data.authorization_url,
      accessCode: payload.data.access_code,
    };
  }

  async verifyTransaction(reference: string): Promise<PaymentVerifyResult> {
    const secretKey = this.getValidatedSecretKey();
    const response = await fetch(
      `${PAYSTACK_API_BASE}/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
        cache: "no-store",
      }
    );

    const payload = (await response.json()) as {
      status: boolean;
      message?: string;
      data?: {
        status: string;
        amount: number;
        reference: string;
        paid_at?: string;
      };
    };

    if (!response.ok || !payload.status || !payload.data) {
      throw new Error(payload.message ?? "Failed to verify Paystack transaction.");
    }

    const mappedStatus =
      payload.data.status === "success"
        ? "success"
        : payload.data.status === "failed"
          ? "failed"
          : "pending";

    return {
      provider: this.providerName,
      mode: this.mode,
      reference: payload.data.reference,
      status: mappedStatus,
      amountNgn: koboToNaira(payload.data.amount),
      paidAt: payload.data.paid_at,
      rawStatus: payload.data.status,
    };
  }
}

export function getPaymentGateway(): PaymentGateway {
  return new PaystackGateway();
}
