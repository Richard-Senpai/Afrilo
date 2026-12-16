/**
 * Currency formatting helpers for Nigerian Naira (NGN).
 * Stores prices in kobo (minor units) internally where appropriate or formats Naira values cleanly.
 */

const ngnFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/** Formats a Naira integer amount (e.g. 125000 -> "₦125,000"). */
export function formatNaira(amountInNaira: number): string {
  return ngnFormatter.format(amountInNaira);
}

/** Converts Naira to kobo for Paystack API payloads. */
export function nairaToKobo(amountInNaira: number): number {
  return Math.round(amountInNaira * 100);
}

/** Converts kobo from Paystack webhooks/responses back to Naira. */
export function koboToNaira(amountInKobo: number): number {
  return amountInKobo / 100;
}
