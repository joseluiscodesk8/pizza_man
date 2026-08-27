import type { Metadata } from "next";

import { PageTransition } from "@/shared";

import { Cart } from "@/features/cart/components/Cart";

export const metadata: Metadata = {
  title: "Carrito",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <PageTransition>
      <Cart />
    </PageTransition>
  );
}
