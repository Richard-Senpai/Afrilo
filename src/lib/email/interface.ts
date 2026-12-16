/**
 * Provider-agnostic transactional email interface.
 */

import type { Order } from "@/types";

export interface EmailSendResult {
  sent: boolean;
  provider: string;
  id?: string;
  skippedReason?: string;
}

export interface EmailProvider {
  readonly providerName: string;
  sendOrderConfirmation(toEmail: string, order: Order): Promise<EmailSendResult>;
}
