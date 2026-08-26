import { PageTransition } from "@/shared";

import { CheckoutPage } from "@/features/checkout";

export default function CheckoutRoute() {
  return (
    <PageTransition>
      <CheckoutPage />
    </PageTransition>
  );
}
