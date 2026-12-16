/**
 * Delivery options and server-authoritative NGN shipping fee calculation.
 */

export type DeliveryMethodId = "lagos" | "nationwide" | "international";

export interface DeliveryOption {
  id: DeliveryMethodId;
  label: string;
  timeline: string;
  rateNgn: number;
  freeThresholdNgn: number;
}

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "lagos",
    label: "Lagos Express",
    timeline: "1–2 business days",
    rateNgn: 5000,
    freeThresholdNgn: 150000,
  },
  {
    id: "nationwide",
    label: "Nationwide Nigeria",
    timeline: "2–4 business days",
    rateNgn: 9500,
    freeThresholdNgn: 220000,
  },
  {
    id: "international",
    label: "International (DHL Express)",
    timeline: "4–7 business days",
    rateNgn: 48000,
    freeThresholdNgn: 450000,
  },
];

export function calculateShippingNgn(
  methodId: DeliveryMethodId,
  subtotalNgn: number
): number {
  const option =
    DELIVERY_OPTIONS.find((o) => o.id === methodId) ?? DELIVERY_OPTIONS[0];
  return subtotalNgn >= option.freeThresholdNgn ? 0 : option.rateNgn;
}
