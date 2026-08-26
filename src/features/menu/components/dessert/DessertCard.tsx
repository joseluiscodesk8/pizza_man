"use client";

import type { Dessert } from "@/features/menu";

import styles from "@/styles/index.module.scss";

import { FadeInImage } from "@/shared";

interface DessertCardProps {
  dessert: Dessert;
  onAdd: (
    dessertId: string
  ) => void;
}

export function DessertCard({
  dessert,
  onAdd
}: DessertCardProps) {
  return (
    <article className={styles.productCard}>
      {dessert.image && (
        <FadeInImage
          src={dessert.image}
          alt={dessert.name}
          width={200}
          height={150}
        />
      )}

      <h3>{dessert.name}</h3>

      {dessert.description && (
        <p>
          {dessert.description}
        </p>
      )}

      <strong>
        $
        {dessert.price.toLocaleString(
          "es-CO"
        )}
      </strong>

      <button
        type="button"
        onClick={() =>
          onAdd(dessert.id)
        }
      >
        Agregar
      </button>
    </article>
  );
}
