/**
 * User interaction events used by Phase 5 personalisation recommendations.
 */

export type InteractionType = "view" | "wishlist" | "add_to_cart" | "purchase";

export interface UserInteractionEvent {
  id: string;
  userId: string;
  productId: string;
  eventType: InteractionType;
  categorySlug?: string;
  size?: string;
  color?: string;
  createdAt: string;
}
