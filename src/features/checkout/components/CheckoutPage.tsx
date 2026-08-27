"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { motion } from "motion/react";

import { useCartStore } from "@/features/cart";
import { WhatsAppButton } from "@/features/whatsapp";

import styles from "@/styles/index.module.scss";

import { CheckoutForm } from "./CheckoutForm";
import { OrderSummary } from "./OrderSummary";

import { OrderService } from "../services/order.service";

import type {
  CheckoutFormData,
  DeliveryMode,
  Order,
} from "../types/checkout.types";

export function CheckoutPage() {
  const router = useRouter();

  const [order, setOrder] =
    useState<Order | null>(null);

  const [deliveryMode, setDeliveryMode] =
    useState<DeliveryMode>("domicilio");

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

  const handleDirectOrder = () => {
    const orderService =
      new OrderService();

    const newOrder =
      orderService.createOrder({
        checkout: {
          customer: {
            name: "",
            phone: "",
          },
          paymentMethod: "cash",
          observations: "",
        },
        items,
        subtotal,
      });

    setOrder(newOrder);
  };

  // ==========================================================
  // CARRITO VACÍO
  // ==========================================================

  if (items.length === 0 && !order) {
    return (
      <main id="main-content" className={styles.checkout}>
        <h1>Checkout</h1>

        <section className={styles.emptyCheckout}>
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
        </section>
      </main>
    );
  }

  // ==========================================================
  // PEDIDO CREADO
  // ==========================================================

  if (order) {
    return (
      <main id="main-content" className={styles.checkout}>
        <h1>Pedido creado</h1>

        <section className={styles.orderCreated}>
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
        </section>
      </main>
    );
  }

  // ==========================================================
  // CHECKOUT
  // ==========================================================

  return (
    <main id="main-content" className={styles.checkout}>
      <h1>Finalizar pedido</h1>

      <OrderSummary
        items={items}
        subtotal={subtotal}
      />

      <button
        className={styles.backButton}
        type="button"
        onClick={() =>
          router.push("/cart")
        }
      >
        Volver al carrito
      </button>

      {/* ======================================================
          TOGGLE: RESTAURANTE / DOMICILIO
          ====================================================== */}

      <div className={styles.deliveryModeToggle} role="group" aria-label="Modo de entrega">
        <motion.button
          type="button"
          layout
          aria-pressed={deliveryMode === "domicilio"}
          className={
            deliveryMode === "domicilio"
              ? `${styles.modeButton} ${styles.modeButtonActive}`
              : styles.modeButton
          }
          onClick={() =>
            setDeliveryMode("domicilio")
          }
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <span aria-hidden="true">🏠</span> Domicilio
        </motion.button>

        <motion.button
          type="button"
          layout
          aria-pressed={deliveryMode === "restaurante"}
          className={
            deliveryMode === "restaurante"
              ? `${styles.modeButton} ${styles.modeButtonActive}`
              : styles.modeButton
          }
          onClick={() =>
            setDeliveryMode("restaurante")
          }
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <span aria-hidden="true">🍽️</span> Restaurante
        </motion.button>
      </div>

      {deliveryMode === "domicilio" ? (
        <CheckoutForm
          deliveryMode={deliveryMode}
          onSubmit={handleSubmit}
        />
      ) : (
        <div className={styles.directOrder}>
          <button
            className={styles.submitButton}
            type="button"
            onClick={handleDirectOrder}
          >
            Enviar pedido
          </button>
        </div>
      )}
    </main>
  );
}
