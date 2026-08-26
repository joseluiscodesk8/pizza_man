import { PageTransition } from "@/shared";

import { Cart } from "@/features/cart/components/Cart";

export default function CartPage() {
  return (
    <PageTransition>
      <Cart />
    </PageTransition>
  );
}
