import type { Ingredient } from "@/features/menu";

interface IngredientSelectorProps {
  ingredients: Ingredient[];
}

export function IngredientSelector({
  ingredients
}: IngredientSelectorProps) {
  return (
    <div>
      <h4>Ingredientes</h4>

      <ul>
        {ingredients.map((ingredient) => (
          <li key={ingredient.id}>
            {ingredient.name}
          </li>
        ))}
      </ul>
    </div>
  );
}