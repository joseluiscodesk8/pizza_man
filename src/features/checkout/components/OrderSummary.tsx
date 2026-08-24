"use client";

import type { CartItemData } from "@/features/cart";

import {
  getItemAdditions,
  getItemUnitTotal
} from "@/features/cart/utils/cart-item.utils";

import styles from "../../../styles/index.module.scss";

interface OrderSummaryProps {
  items: CartItemData[];
  subtotal: number;
}

export function OrderSummary({
  items,
  subtotal
}: OrderSummaryProps) {
  return (
    <section
      className={styles.orderSummary}
    >
      <h2>Resumen del pedido</h2>

      {items.map((item) => {
        const additions = getItemAdditions(item);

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

      <strong>
        Total: $
        {subtotal.toLocaleString("es-CO")}
      </strong>
    </section>
  );
}