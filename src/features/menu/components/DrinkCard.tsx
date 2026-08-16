"use client";

import type { Drink } from "@/features/menu";

interface DrinkCardProps {
  drink: Drink;
  onAdd: (drinkId: string) => void;
}

export function DrinkCard({
  drink,
  onAdd
}: DrinkCardProps) {
  return (
    <article>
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
        <p>{drink.description}</p>
      )}

      <strong>
        ${drink.price.toLocaleString("es-CO")}
      </strong>

      <button
        type="button"
        onClick={() => onAdd(drink.id)}
      >
        Agregar
      </button>
    </article>
  );
}