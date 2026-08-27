"use client";

import { useState } from "react";

import { AnimatePresence, motion } from "motion/react";

import type { CartItemData } from "@/features/cart";

import {
  getItemAdditions,
  getItemUnitTotal
} from "@/features/cart/utils/cart-item.utils";

import styles from "@/styles/index.module.scss";

interface OrderSummaryProps {
  items: CartItemData[];
  subtotal: number;
}

export function OrderSummary({
  items,
  subtotal
}: OrderSummaryProps) {
  const [isExpanded, setIsExpanded] =
    useState(false);

  return (
    <section
      className={styles.orderSummary}
    >
      <div className={styles.orderSummaryHeader}>
        <h2>Resumen del pedido</h2>

        <button
          type="button"
          className={
            isExpanded
              ? `${styles.toggleButton} ${styles.toggleButtonExpanded}`
              : styles.toggleButton
          }
          aria-expanded={isExpanded}
          aria-label={
            isExpanded
              ? "Ocultar detalle del pedido"
              : "Mostrar detalle del pedido"
          }
          onClick={() =>
            setIsExpanded((prev) => !prev)
          }
        >
          <motion.span
            aria-hidden="true"
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ display: "inline-block" }}
          >
            ▾
          </motion.span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            {items.map((item) => {
            const additions =
              getItemAdditions(item);

            const unitTotal =
              getItemUnitTotal(item);

            const itemTotal =
              unitTotal * item.quantity;

            return (
              <article key={item.id}>
                <h3>
                  {item.productName}
                </h3>

                {item.type === "pizza" && (
                  <p>
                    Tamaño: {item.sizeName}
                  </p>
                )}

                {item.type === "pasta" && (
                  <p>
                    Tipo: {item.pastaTypeName}
                  </p>
                )}

                {additions.length > 0 && (
                  <p>
                    Adiciones:{" "}
                    {additions
                      .map(
                        (addition) =>
                          addition.name
                      )
                      .join(", ")}
                  </p>
                )}

                <p>
                  Cantidad: {item.quantity}
                </p>

                <p>
                  $
                  {itemTotal.toLocaleString(
                    "es-CO"
                  )}
                </p>
              </article>
            );
          })}

          <hr />
          </motion.div>
        )}
      </AnimatePresence>

      <strong>
        Total: $
        {subtotal.toLocaleString("es-CO")}
      </strong>
    </section>
  );
}
