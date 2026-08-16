"use client";

import type { CartItemData } from "@/features/cart";

interface OrderSummaryProps {
  items: CartItemData[];
  subtotal: number;
}

export function OrderSummary({
  items,
  subtotal
}: OrderSummaryProps) {
  return (
    <section>
      <h2>Resumen del pedido</h2>

      {items.map((item) => {
        const additionsTotal =
          item.additions.reduce(
            (total, addition) =>
              total + addition.price,
            0
          );

        const unitTotal =
          item.unitPrice +
          additionsTotal;

        const itemTotal =
          unitTotal * item.quantity;

        return (
          <article key={item.id}>
            <h3>
              {item.productName}
            </h3>

            {item.sizeName && (
              <p>
                Tamaño: {item.sizeName}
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