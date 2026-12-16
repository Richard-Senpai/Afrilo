"use client";

/**
 * AuthContext — lightweight client session state synchronized with Supabase Auth.
 * Automatically triggers guest cart and wishlist merge into the customer's account
 * whenever a user signs in (email/password or Google OAuth).
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { isSupabaseConfigured } from "@/config/env";
import { createSupabaseBrowserClient } from "@/lib/db/supabase-browser";
import { useCartContext } from "@/features/cart/CartContext";
import { useWishlistContext } from "@/features/wishlist/WishlistContext";

export interface ClientAuthUser {
  id: string;
  email: string;
  fullName?: string;
}

interface AuthContextValue {
  user: ClientAuthUser | null;
  loading: boolean;
  isConfigured: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<ClientAuthUser | null>(null);
  const [loading, setLoading] = useState(configured);
  const mergedForUserRef = useRef<string | null>(null);

  const { items: cartItems, replaceItems } = useCartContext();
  const { exportForLoginMerge, replaceIds } = useWishlistContext();

  const mergeGuestData = useCallback(
    async (userId: string) => {
      if (mergedForUserRef.current === userId) return;
      mergedForUserRef.current = userId;

      try {
        const cartRes = await fetch("/api/cart/merge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: cartItems.map((i) => ({
              productId: i.productId,
              variantId: i.variantId,
              quantity: i.quantity,
            })),
          }),
        });
        if (cartRes.ok) {
          const data = (await cartRes.json()) as { items?: typeof cartItems };
          if (Array.isArray(data.items) && data.items.length > 0) {
            replaceItems(data.items);
          }
        }
      } catch {
        // Keep local guest cart intact if merge fails transiently
      }

      try {
        const wishRes = await fetch("/api/wishlist/merge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productIds: exportForLoginMerge() }),
        });
        if (wishRes.ok) {
          const data = (await wishRes.json()) as { productIds?: string[] };
          if (Array.isArray(data.productIds)) {
            replaceIds(data.productIds);
          }
        }
      } catch {
        // Keep local wishlist intact on transient network failure
      }
    },
    [cartItems, exportForLoginMerge, replaceIds, replaceItems]
  );

  useEffect(() => {
    if (!configured) return;

    const supabase = createSupabaseBrowserClient();
    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      if (data.user) {
        const nextUser: ClientAuthUser = {
          id: data.user.id,
          email: data.user.email ?? "",
          fullName:
            (data.user.user_metadata?.full_name as string | undefined) ??
            undefined,
        };
        setUser(nextUser);
        void mergeGuestData(nextUser.id);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      if (session?.user) {
        const nextUser: ClientAuthUser = {
          id: session.user.id,
          email: session.user.email ?? "",
          fullName:
            (session.user.user_metadata?.full_name as string | undefined) ??
            undefined,
        };
        setUser(nextUser);
        void mergeGuestData(nextUser.id);
      } else {
        mergedForUserRef.current = null;
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [configured, mergeGuestData]);

  const signOut = useCallback(async () => {
    if (configured) {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      await fetch("/api/auth/logout", { method: "POST" });
    }
    mergedForUserRef.current = null;
    setUser(null);
  }, [configured]);

  const value = useMemo(
    () => ({ user, loading, isConfigured: configured, signOut }),
    [user, loading, configured, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuthContext must be used inside AuthProvider");
  }
  return ctx;
}
