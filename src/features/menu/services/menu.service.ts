import type {
  Addition,
  Category,
  Drink,
  Ingredient,
  MenuType,
  Pasta,
  PastaDetails,
  PastaType,
  Pizza,
  PizzaDetails,
  Promotion,
  Size
} from "@/features/menu";

import {
  JsonMenuRepository
} from "@/infrastructure/repositories";

import type { MenuRepository } from "@/infrastructure/repositories/menu/menu.repository";

export class MenuService {
  constructor(private readonly repository: MenuRepository) {}

  async getPizzas(): Promise<Pizza[]> {
    return this.repository.getPizzas();
  }

  async getAvailablePizzas(): Promise<Pizza[]> {
    const pizzas = await this.repository.getPizzas();

    return pizzas.filter((pizza) => pizza.available);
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

  async getIngredients(): Promise<Ingredient[]> {
    return this.repository.getIngredients();
  }

  async getSizes(): Promise<Size[]> {
    return this.repository.getSizes();
  }

  async getDrinks(): Promise<Drink[]> {
    return this.repository.getDrinks();
  }

  async getPromotions(): Promise<Promotion[]> {
    return this.repository.getPromotions();
  }

  async getAdditions(): Promise<Addition[]> {
    return this.repository.getAdditions();
  }

  async getCategories(): Promise<Category[]> {
    return this.repository.getCategories();
  }

  async getMenuTypes(): Promise<MenuType[]> {
    return this.repository.getMenuTypes();
  }

  async getPastas(): Promise<Pasta[]> {
    return this.repository.getPastas();
  }

  async getPastaTypes(): Promise<PastaType[]> {
    return this.repository.getPastaTypes();
  }

  async getPastaDetails(): Promise<PastaDetails[]> {
    const [
      pastas,
      ingredients,
      pastaTypes
    ] = await Promise.all([
      this.repository.getPastas(),
      this.repository.getIngredients(),
      this.repository.getPastaTypes()
    ]);

    return pastas
      .filter((pasta) => pasta.available)
      .map((pasta) => {
        const pastaIngredients = pasta.ingredientIds
          .map((ingredientId) =>
            ingredients.find(
              (ingredient) => ingredient.id === ingredientId
            )
          )
          .filter(
            (ingredient): ingredient is Ingredient =>
              ingredient !== undefined
          );

        const pastaPastaTypes = pasta.pastaTypeIds
          .map((pastaTypeId) =>
            pastaTypes.find(
              (pastaType) => pastaType.id === pastaTypeId
            )
          )
          .filter(
            (pastaType): pastaType is PastaType =>
              pastaType !== undefined
          );

        return {
          ...pasta,
          ingredients: pastaIngredients,
          pastaTypes: pastaPastaTypes
        };
      });
  }
}

export function createMenuService(): MenuService {
  const repository = new JsonMenuRepository();

  return new MenuService(repository);
}