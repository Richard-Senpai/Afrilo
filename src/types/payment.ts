/**
 * Provider-agnostic payment gateway contract.
 * Implemented first by Paystack (NGN TEST mode); future gateways implement the same interface.
 */

export type PaymentMode = "test" | "live";

export interface PaymentInitInput {
  email: string;
  amountNgn: number;
  reference: string;
  callbackUrl: string;
  metadata?: Record<string, unknown>;
}

export interface PaymentInitResult {
  provider: string;
  mode: PaymentMode;
  reference: string;
  authorizationUrl: string;
  accessCode?: string;
}

export interface PaymentVerifyResult {
  provider: string;
  mode: PaymentMode;
  reference: string;
  status: "success" | "failed" | "pending";
  amountNgn: number;
  paidAt?: string;
  rawStatus?: string;
}

export interface PaymentGateway {
  readonly providerName: string;
  readonly mode: PaymentMode;
  initializeTransaction(input: PaymentInitInput): Promise<PaymentInitResult>;
  verifyTransaction(reference: string): Promise<PaymentVerifyResult>;
}
