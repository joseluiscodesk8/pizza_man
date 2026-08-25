import ingredientsData from "@/data/shared/ingredients.json";
import drinksData from "@/data/shared/drinks.json";
import promotionsData from "@/data/shared/promotions.json";
import additionsData from "@/data/shared/additions.json";
import categoriesData from "@/data/shared/categories.json";
import menuTypesData from "@/data/shared/menuTypes.json";

import type {
  Addition,
  Category,
  Dessert,
  Drink,
  Ingredient,
  MenuType,
  Pasta,
  PastaType,
  Pizza,
  Promotion,
  PromotionItem,
  Size,
  Specialty
} from "@/features/menu";

import type { MenuRepository } from "./menu.repository";
import { JsonDessertRepository } from "./json-dessert.repository";
import { JsonPastaRepository } from "./json-pasta.repository";
import { JsonPizzaRepository } from "./json-pizza.repository";
import { JsonSpecialtyRepository } from "./json-specialty.repository";

function mapPromotionItem(
  item: {
    type: string;
    itemId: string;
    quantity: number;
    sizeId?: string;
  }
): PromotionItem {
  if (
    item.type !== "pizza" &&
    item.type !== "drink" &&
    item.type !== "addition"
  ) {
    throw new Error(
      `Tipo de promoción inválido: ${item.type}`
    );
  }

  return {
    type: item.type,
    itemId: item.itemId,
    quantity: item.quantity,
    ...(item.sizeId
      ? {
          sizeId: item.sizeId
        }
      : {})
  };
}

export class JsonMenuRepository
  implements MenuRepository
{
  private readonly pizzaRepository =
    new JsonPizzaRepository();

  private readonly pastaRepository =
    new JsonPastaRepository();

  private readonly specialtyRepository =
    new JsonSpecialtyRepository();

  private readonly dessertRepository =
    new JsonDessertRepository();

  // ====================================================
  // PIZZA (delegado a JsonPizzaRepository)
  // ====================================================

  async getPizzas(): Promise<Pizza[]> {
    return this.pizzaRepository.getPizzas();
  }

  async getSizes(): Promise<Size[]> {
    return this.pizzaRepository.getSizes();
  }

  // ====================================================
  // PASTA (delegado a JsonPastaRepository)
  // ====================================================

  async getPastas(): Promise<Pasta[]> {
    return this.pastaRepository.getPastas();
  }

  async getPastaTypes(): Promise<PastaType[]> {
    return this.pastaRepository.getPastaTypes();
  }

  // ====================================================
  // ESPECIALIDADES (delegado a JsonSpecialtyRepository)
  // ====================================================

  async getSpecialties(): Promise<Specialty[]> {
    return this.specialtyRepository.getSpecialties();
  }

  async getExtras(): Promise<Addition[]> {
    return this.specialtyRepository.getExtras();
  }

  // ====================================================
  // POSTRES (delegado a JsonDessertRepository)
  // ====================================================

  async getDesserts(): Promise<Dessert[]> {
    return this.dessertRepository.getDesserts();
  }

  // ====================================================
  // COMPARTIDO
  // ====================================================

  async getIngredients(): Promise<Ingredient[]> {
    return ingredientsData;
  }

  async getDrinks(): Promise<Drink[]> {
    return drinksData;
  }

  async getPromotions(): Promise<Promotion[]> {
    return promotionsData.map(
      (promotion) => ({
        ...promotion,
        items: promotion.items.map(
          mapPromotionItem
        )
      })
    );
  }

  async getAdditions(): Promise<Addition[]> {
    return additionsData;
  }

  async getCategories(): Promise<Category[]> {
    return categoriesData;
  }

  async getMenuTypes(): Promise<MenuType[]> {
    return menuTypesData;
  }
}