import type { Metadata } from "next";

import { PageTransition } from "@/shared";

import { CheckoutPage } from "@/features/checkout";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: true },
};

export default function CheckoutRoute() {
  return (
    <PageTransition>
      <CheckoutPage />
    </PageTransition>
  );
}
