"use client";

interface CartSummaryProps {
  totalItems: number;
  subtotal: number;
}

export function CartSummary({
  totalItems,
  subtotal
}: CartSummaryProps) {
  return (
    <section>
      <h2>Resumen del pedido</h2>

      <p>
        Productos: {totalItems}
      </p>

      <p>
        Subtotal: $
        {subtotal.toLocaleString("es-CO")}
      </p>

      <strong>
        Total: $
        {subtotal.toLocaleString("es-CO")}
      </strong>
    </section>
  );
}