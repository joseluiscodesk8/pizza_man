"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useCartStore } from "@/features/cart";
import { WhatsAppButton } from "@/features/whatsapp";

import { CheckoutForm } from "./CheckoutForm";
import { OrderSummary } from "./OrderSummary";

import { OrderService } from "../services/order.service";

import type {
  CheckoutFormData,
  Order,
} from "../types/checkout.types";

export function CheckoutPage() {
  const router = useRouter();

  const [order, setOrder] =
    useState<Order | null>(null);

  const items = useCartStore(
    (state) => state.items
  );

  const getSubtotal = useCartStore(
    (state) => state.getSubtotal
  );

  const subtotal = getSubtotal();

  const handleSubmit = (
    data: CheckoutFormData
  ) => {
    const orderService =
      new OrderService();

    const newOrder =
      orderService.createOrder({
        checkout: data,
        items,
        subtotal,
      });

    setOrder(newOrder);
  };

  if (items.length === 0 && !order) {
    return (
      <main>
        <h1>Checkout</h1>

        <p>
          No tienes productos en el carrito.
        </p>

        <button
          type="button"
          onClick={() =>
            router.push("/menu")
          }
        >
          Volver al menú
        </button>
      </main>
    );
  }

  if (order) {
    return (
      <main>
        <h1>Pedido creado</h1>

        <p>
          Tu pedido está listo para
          enviarse por WhatsApp.
        </p>

        <p>
          Total:{" "}
          {order.total.toLocaleString(
            "es-CO",
            {
              style: "currency",
              currency: "COP",
              maximumFractionDigits: 0,
            }
          )}
        </p>

        <WhatsAppButton
          order={order}
        />

        <button
          type="button"
          onClick={() =>
            router.push("/menu")
          }
        >
          Volver al menú
        </button>
      </main>
    );
  }

  return (
    <main>
      <h1>Finalizar pedido</h1>

      <OrderSummary
        items={items}
        subtotal={subtotal}
      />

      <button
        type="button"
        onClick={() =>
          router.push("/cart")
        }
      >
        Volver al carrito
      </button>

      <CheckoutForm
        onSubmit={handleSubmit}
      />
    </main>
  );
}