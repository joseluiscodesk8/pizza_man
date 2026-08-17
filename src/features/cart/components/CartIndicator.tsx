"use client";

import Link from "next/link";

import { useCartStore } from "../store/cart.store";

export function CartIndicator() {
  const totalItems = useCartStore(
    (state) => state.getTotalItems()
  );

  return (
    <Link href="/cart">
      🛒 Carrito
      {totalItems > 0 && (
        <> ({totalItems})</>
      )}
    </Link>
  );
}