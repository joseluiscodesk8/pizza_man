import type { CartItemData } from "@/features/cart";

import type {
  CheckoutFormData,
  Order
} from "../types/checkout.types";

interface CreateOrderInput {
  checkout: CheckoutFormData;
  items: CartItemData[];
  subtotal: number;
}

export class OrderService {
  createOrder(
    input: CreateOrderInput
  ): Order {
    return {
      id: crypto.randomUUID(),

      customer: input.checkout.customer,

      deliveryAddress:
        input.checkout.deliveryAddress,

      paymentMethod:
        input.checkout.paymentMethod,

      observations:
        input.checkout.observations,

      items: input.items,

      subtotal: input.subtotal,

      total: input.subtotal,

      createdAt: new Date().toISOString()
    };
  }
}