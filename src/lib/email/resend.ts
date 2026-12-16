/**
 * Resend transactional email provider (https://resend.com).
 * Uses native fetch against Resend's REST API — zero extra SDK overhead.
 * Gracefully skips if RESEND_API_KEY is not configured yet in .env.local.
 */

import { getServerEnv } from "@/config/env";
import { formatNaira } from "@/lib/utils/currency";
import type { Order } from "@/types";
import type { EmailProvider, EmailSendResult } from "./interface";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderOrderConfirmationHtml(order: Order): string {
  const rows = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #EBD3DC;font-size:14px;color:#000000;">
          <strong>${escapeHtml(item.title)}</strong><br/>
          <span style="font-size:12px;color:#555555;">Size ${escapeHtml(item.size)} · ${escapeHtml(item.color)} · Qty ${item.quantity}</span>
        </td>
        <td align="right" style="padding:12px 0;border-bottom:1px solid #EBD3DC;font-size:14px;font-weight:600;color:#7C031D;">
          ${formatNaira(item.unitPriceNgn * item.quantity)}
        </td>
      </tr>`
    )
    .join("");

  const addr = order.shippingAddress;

  return `
  <!doctype html>
  <html>
    <body style="margin:0;padding:0;background:#F9E2EA;font-family:Poppins,Arial,sans-serif;color:#000000;">
      <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
        <tr>
          <td align="center">
            <table width="100%" style="max-width:600px;background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #B87080;">
              <tr>
                <td style="background:#7C031D;padding:28px 32px;color:#F9E2EA;">
                  <div style="font-size:26px;font-weight:800;letter-spacing:-0.04em;text-transform:lowercase;">afrilo</div>
                  <div style="margin-top:6px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#F9E2EA;">fashion rooted in culture.</div>
                </td>
              </tr>
              <tr>
                <td style="padding:32px;">
                  <h1 style="margin:0 0 8px;font-size:24px;color:#7C031D;">Thank you for your order</h1>
                  <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#333333;">
                    Your payment has been verified and our Lagos atelier is preparing your pieces.
                  </p>
                  <div style="background:#F9E2EA;border-radius:12px;padding:16px 20px;margin-bottom:24px;font-size:13px;">
                    <strong>Order Number:</strong> ${escapeHtml(order.orderNumber)}<br/>
                    <strong>Payment Reference:</strong> ${escapeHtml(order.paymentReference ?? "Verified")}
                  </div>
                  <table width="100%" cellpadding="0" cellspacing="0">${rows}</table>
                  <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;font-size:14px;">
                    <tr>
                      <td style="padding:4px 0;color:#555555;">Subtotal</td>
                      <td align="right" style="padding:4px 0;">${formatNaira(order.subtotalNgn)}</td>
                    </tr>
                    <tr>
                      <td style="padding:4px 0;color:#555555;">Shipping</td>
                      <td align="right" style="padding:4px 0;">${order.shippingNgn === 0 ? "Complimentary" : formatNaira(order.shippingNgn)}</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 0 0;font-weight:700;font-size:16px;color:#7C031D;">Total Paid</td>
                      <td align="right" style="padding:10px 0 0;font-weight:700;font-size:16px;color:#7C031D;">${formatNaira(order.totalNgn)}</td>
                    </tr>
                  </table>
                  <div style="margin-top:24px;padding-top:20px;border-top:1px solid #EBD3DC;font-size:13px;line-height:1.6;color:#333333;">
                    <strong style="color:#7C031D;">Delivery Address</strong><br/>
                    ${escapeHtml(addr.fullName)}<br/>
                    ${escapeHtml(addr.line1)}${addr.line2 ? `, ${escapeHtml(addr.line2)}` : ""}<br/>
                    ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)}, ${escapeHtml(addr.country)}<br/>
                    ${escapeHtml(addr.phone)}
                  </div>
                </td>
              </tr>
              <tr>
                <td style="background:#7C031D;padding:20px 32px;font-size:12px;color:#F9E2EA;">
                  only the best for the best, available for all sizes and all ages. · Lagos, Nigeria
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

export class ResendEmailProvider implements EmailProvider {
  readonly providerName = "resend";

  async sendOrderConfirmation(
    toEmail: string,
    order: Order
  ): Promise<EmailSendResult> {
    const { resendApiKey, emailFrom } = getServerEnv();
    if (!resendApiKey || resendApiKey.includes("replace_with")) {
      return {
        sent: false,
        provider: this.providerName,
        skippedReason: "RESEND_API_KEY not configured",
      };
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: emailFrom,
        to: [toEmail],
        subject: `Order Confirmed — ${order.orderNumber} | Afrilo`,
        html: renderOrderConfirmationHtml(order),
      }),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "Unknown error");
      console.error("[Afrilo Email] Resend error:", response.status, text);
      return {
        sent: false,
        provider: this.providerName,
        skippedReason: `Resend HTTP ${response.status}`,
      };
    }

    const data = (await response.json()) as { id?: string };
    return {
      sent: true,
      provider: this.providerName,
      id: data.id,
    };
  }
}

export function getEmailProvider(): EmailProvider {
  return new ResendEmailProvider();
}
