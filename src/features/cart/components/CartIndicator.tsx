"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useCartStore } from "../store/cart.store";

export function CartIndicator() {
  const [hydrated, setHydrated] = useState(false);

  const totalItems = useCartStore(
    (state) => state.getTotalItems()
  );

  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <Link href="/cart">
      🛒 Carrito
      {hydrated && totalItems > 0 && (
        <> ({totalItems})</>
      )}
    </Link>
  );
}