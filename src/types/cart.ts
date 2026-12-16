/**
 * Cart item types shared between guest localStorage cart and checkout merge flow.
 */

export interface CartItem {
  variantKey: string;
  productId: string;
  variantId: string;
  slug: string;
  title: string;
  imageUrl: string;
  size: string;
  color: string;
  unitPriceNgn: number;
  quantity: number;
  maxStock: number;
}
