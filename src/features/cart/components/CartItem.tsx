"use client";

import type { CartItemData } from "@/features/cart";

import styles from "../../../styles/index.module.scss";

interface CartItemProps {
  item: CartItemData;

  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
  onRemove: (itemId: string) => void;
}

export function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove
}: CartItemProps) {
  const additionsTotal =
    item.additions.reduce(
      (total, addition) =>
        total + addition.price,
      0
    );

  const unitTotal =
    item.unitPrice + additionsTotal;

  const itemTotal =
    unitTotal * item.quantity;

  return (
    <article className={styles.cartItem}>
      <h3>{item.productName}</h3>

      {item.sizeName && (
        <p>
          Tamaño: {item.sizeName}
        </p>
      )}

      {item.additions.length > 0 && (
        <ul>
          {item.additions.map(
            (addition) => (
              <li key={addition.id}>
                {addition.name}
              </li>
            )
          )}
        </ul>
      )}

      <p>
        Precio unitario: $
        {unitTotal.toLocaleString("es-CO")}
      </p>

      <div className={styles.quantity}>
        <button
          type="button"
          onClick={() =>
            onDecrease(item.id)
          }
        >
          -
        </button>

        <span>
          {item.quantity}
        </span>

        <button
          type="button"
          onClick={() =>
            onIncrease(item.id)
          }
        >
          +
        </button>
      </div>

      <strong>
        Total: $
        {itemTotal.toLocaleString("es-CO")}
      </strong>

      <button
        type="button"
        onClick={() =>
          onRemove(item.id)
        }
      >
        Eliminar
      </button>
    </article>
  );
}