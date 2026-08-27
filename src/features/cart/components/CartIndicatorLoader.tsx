"use client";

import Link from "next/link";
import dynamic from "next/dynamic";

const CartIndicator = dynamic(
  () =>
    import("@/features/cart/components/CartIndicator").then(
      (mod) => mod.CartIndicator
    ),
  {
    // El contador depende de localStorage (Zustand persist):
    // se renderiza solo en el cliente y no infla el chunk
    // inicial del layout.
    ssr: false,
    loading: () => <Link href="/cart">🛒 Carrito</Link>,
  }
);

export function CartIndicatorLoader() {
  return <CartIndicator />;
}