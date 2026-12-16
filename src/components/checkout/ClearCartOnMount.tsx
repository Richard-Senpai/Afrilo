"use client";

/**
 * Clears local guest cart state once a server-verified order confirmation renders.
 */

import { useEffect } from "react";
import { useCart } from "@/hooks/useCart";

export function ClearCartOnMount() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return null;
}
