"use client";

import { useRouter } from "next/navigation";

import { useCartStore } from "@/features/cart";

import { CheckoutForm } from "./CheckoutForm";

import { OrderSummary } from "./OrderSummary";

import { OrderService } from "../services/order.service";

import type { CheckoutFormData } from "../types/checkout.types";

export function CheckoutPage() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);

  const getSubtotal = useCartStore((state) => state.getSubtotal);

  const subtotal = getSubtotal();

  const handleSubmit = (data: CheckoutFormData) => {
    const orderService = new OrderService();

    const order = orderService.createOrder({
      checkout: data,
      items,
      subtotal,
    });

    console.log("Pedido creado:", order);

    router.push("/menu");
  };

  if (items.length === 0) {
    return (
      <main>
        <h1>Checkout</h1>

        <p>No tienes productos en el carrito.</p>

        <button type="button" onClick={() => router.push("/menu")}>
          Volver al menú
        </button>
      </main>
    );
  }

  return (
    <main>
      <h1>Finalizar pedido</h1>

      <OrderSummary items={items} subtotal={subtotal} />

      <button type="button" onClick={() => router.push("/cart")}>
        Volver al carrito
      </button>

      <CheckoutForm onSubmit={handleSubmit} />
    </main>
  );
}
