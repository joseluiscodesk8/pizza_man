import type { Ingredient } from "@/features/menu";

import styles from "../../../../styles/index.module.scss";

interface IngredientSelectorProps {
  ingredients: Ingredient[];
}

export function IngredientSelector({
  ingredients
}: IngredientSelectorProps) {
  return (
    <div className={styles.ingredientSelector}>
      <h4>Ingredientes</h4>

      <ul>
        {ingredients.map(
          (ingredient) => (
            <li key={ingredient.id}>
              {ingredient.name}
            </li>
          )
        )}
      </ul>
    </div>
  );
}