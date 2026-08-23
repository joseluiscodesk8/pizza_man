import type {
  Ingredient,
  Pizza,
  PizzaDetails,
  Size
} from "@/features/menu";

import type { MenuRepository } from "@/infrastructure/repositories/menu/menu.repository";

export class PizzaService {
  constructor(private readonly repository: MenuRepository) {}

  async getPizzas(): Promise<Pizza[]> {
    return this.repository.getPizzas();
  }

  async getAvailablePizzas(): Promise<Pizza[]> {
    const pizzas = await this.repository.getPizzas();

    return pizzas.filter((pizza) => pizza.available);
  }

  async getSizes(): Promise<Size[]> {
    return this.repository.getSizes();
  }

  async getPizzaDetails(): Promise<PizzaDetails[]> {
    const [
      pizzas,
      ingredients,
      sizes
    ] = await Promise.all([
      this.repository.getPizzas(),
      this.repository.getIngredients(),
      this.repository.getSizes()
    ]);

    return pizzas
      .filter((pizza) => pizza.available)
      .map((pizza) => {
        const pizzaIngredients = pizza.ingredientIds
          .map((ingredientId) =>
            ingredients.find(
              (ingredient) => ingredient.id === ingredientId
            )
          )
          .filter(
            (ingredient): ingredient is Ingredient =>
              ingredient !== undefined
          );

        const pizzaSizes = pizza.prices
          .map((pizzaPrice) =>
            sizes.find(
              (size) => size.id === pizzaPrice.sizeId
            )
          )
          .filter(
            (size): size is Size =>
              size !== undefined
          );

        return {
          ...pizza,
          ingredients: pizzaIngredients,
          sizes: pizzaSizes
        };
      });
  }
}