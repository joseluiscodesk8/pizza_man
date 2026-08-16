import type {
  Addition,
  Drink,
  Ingredient,
  Pizza,
  Promotion,
  Size
} from "@/features/menu";

export interface MenuRepository {
  getPizzas(): Promise<Pizza[]>;
  getIngredients(): Promise<Ingredient[]>;
  getSizes(): Promise<Size[]>;
  getDrinks(): Promise<Drink[]>;
  getPromotions(): Promise<Promotion[]>;
  getAdditions(): Promise<Addition[]>;
}