"use client";

import type { CartItemData } from "@/features/cart";

import { getItemAdditions, getItemUnitTotal } from "../utils/cart-item.utils";

import styles from "@/styles/index.module.scss";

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
  const additions = getItemAdditions(item);

  const unitTotal =
    getItemUnitTotal(item);

  const itemTotal =
    unitTotal * item.quantity;

  return (
    <article className={styles.cartItem}>
      <h3>{item.productName}</h3>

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
        <ul>
          {additions.map(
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
          aria-label={`Disminuir cantidad de ${item.productName}`}
          onClick={() =>
            onDecrease(item.id)
          }
        >
          -
        </button>

        <span aria-label={`Cantidad: ${item.quantity}`}>
          {item.quantity}
        </span>

        <button
          type="button"
          aria-label={`Aumentar cantidad de ${item.productName}`}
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