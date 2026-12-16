"use client";

/**
 * WishlistContext — guest-friendly saved items stored in localStorage.
 * Designed with exportForLoginMerge() so Phase 3 auth seamlessly merges
 * guest wishlist items into the customer's Supabase wishlist on sign-in.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const WISHLIST_STORAGE_KEY = "afrilo_guest_wishlist_v1";

interface WishlistContextValue {
  ids: string[];
  count: number;
  hydrated: boolean;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  replaceIds: (nextIds: string[]) => void;
  clearWishlist: () => void;
  exportForLoginMerge: () => string[];
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
    } catch {
      // Ignore corrupt storage safely
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore private-mode quota issues
    }
  }, [ids, hydrated]);

  const isWishlisted = useCallback(
    (productId: string) => ids.includes(productId),
    [ids]
  );

  const toggleWishlist = useCallback((productId: string) => {
    setIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev]
    );
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const replaceIds = useCallback((nextIds: string[]) => {
    setIds(nextIds);
  }, []);

  const clearWishlist = useCallback(() => setIds([]), []);

  const exportForLoginMerge = useCallback(() => [...ids], [ids]);

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      hydrated,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      replaceIds,
      clearWishlist,
      exportForLoginMerge,
    }),
    [
      ids,
      hydrated,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      replaceIds,
      clearWishlist,
      exportForLoginMerge,
    ]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlistContext(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlistContext must be used inside WishlistProvider");
  }
  return ctx;
}
