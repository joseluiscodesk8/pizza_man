import type { Metadata } from "next";

import type { CSSProperties } from "react";

import dynamic from "next/dynamic";

import { PageTransition } from "@/shared";

export const metadata: Metadata = {
  title: "Carrito",
  robots: { index: false, follow: true },
};

const loadingStyle: CSSProperties = {
  textAlign: "center",
  padding: "2rem 1rem",
  color: "#7a6b5d",
};

const Cart = dynamic(
  () =>
    import("@/features/cart/components/Cart").then(
      (mod) => mod.Cart
    ),
  {
    loading: () => (
      <p style={loadingStyle}>Cargando carrito…</p>
    ),
  }
);

export default function CartPage() {
  return (
    <PageTransition>
      <Cart />
    </PageTransition>
  );
}
