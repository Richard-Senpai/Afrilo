/**
 * Order and fulfillment domain types.
 */

export type OrderStatus =
  | "pending_payment"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface ShippingAddress {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  size: string;
  color: string;
  imageUrl: string;
  unitPriceNgn: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  subtotalNgn: number;
  shippingNgn: number;
  totalNgn: number;
  currency: "NGN";
  paymentProvider: string;
  paymentReference?: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}
