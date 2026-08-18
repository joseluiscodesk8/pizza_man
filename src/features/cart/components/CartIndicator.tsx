"use client";

import Link from "next/link";

import { useCartStore } from "../store/cart.store";

export function CartIndicator() {
  const totalItems = useCartStore(
    (state) => state.getTotalItems()
  );

  const hasHydrated = useCartStore(
    (state) => state.hasHydrated
  );

  return (
    <Link href="/cart">
      🛒 Carrito

      {hasHydrated &&
        totalItems > 0 && (
          <> ({totalItems})</>
        )}
    </Link>
  );
}