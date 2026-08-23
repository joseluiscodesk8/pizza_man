"use client";

import type { Drink } from "@/features/menu";

import styles from "../../../../styles/index.module.scss";

interface DrinkCardProps {
  drink: Drink;
  onAdd: (
    drinkId: string
  ) => void;
}

export function DrinkCard({
  drink,
  onAdd
}: DrinkCardProps) {
  return (
    <article className={styles.drinkCard}>
      {drink.image && (
        <img
          src={drink.image}
          alt={drink.name}
          width={200}
          height={150}
        />
      )}

      <h3>{drink.name}</h3>

      {drink.description && (
        <p>
          {drink.description}
        </p>
      )}

      <strong>
        $
        {drink.price.toLocaleString(
          "es-CO"
        )}
      </strong>

      <button
        type="button"
        onClick={() =>
          onAdd(drink.id)
        }
      >
        Agregar
      </button>
    </article>
  );
}