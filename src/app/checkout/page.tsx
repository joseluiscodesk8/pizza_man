import type { Metadata } from "next";

import type { CSSProperties } from "react";

import dynamic from "next/dynamic";

import { PageTransition } from "@/shared";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: true },
};

const loadingStyle: CSSProperties = {
  textAlign: "center",
  padding: "2rem 1rem",
  color: "#7a6b5d",
};

const CheckoutPage = dynamic(
  () =>
    import(
      "@/features/checkout/components/CheckoutPage"
    ).then((mod) => mod.CheckoutPage),
  {
    loading: () => (
      <p style={loadingStyle}>Cargando pago…</p>
    ),
  }
);

export default function CheckoutRoute() {
  return (
    <PageTransition>
      <CheckoutPage />
    </PageTransition>
  );
}
