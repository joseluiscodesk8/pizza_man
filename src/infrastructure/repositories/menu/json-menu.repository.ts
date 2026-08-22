import pizzasData from "@/data/pizzas.json";
import ingredientsData from "@/data/ingredients.json";
import sizesData from "@/data/sizes.json";
import drinksData from "@/data/drinks.json";
import promotionsData from "@/data/promotions.json";
import additionsData from "@/data/additions.json";
import categoriesData from "@/data/categories.json";
import menuTypesData from "@/data/menuTypes.json";
import pastasData from "@/data/pastas.json";
import pastaTypesData from "@/data/pastaTypes.json";

import type {
  Addition,
  Category,
  Drink,
  Ingredient,
  MenuType,
  Pasta,
  PastaType,
  Pizza,
  Promotion,
  PromotionItem,
  Size
} from "@/features/menu";

import type { MenuRepository } from "./menu.repository";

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
  async getPizzas(): Promise<Pizza[]> {
    return pizzasData;
  }

  async getIngredients(): Promise<Ingredient[]> {
    return ingredientsData;
  }

  async getSizes(): Promise<Size[]> {
    return sizesData;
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

  async getPastas(): Promise<Pasta[]> {
  return pastasData;
}

async getPastaTypes(): Promise<PastaType[]> {
  return pastaTypesData;
}
}