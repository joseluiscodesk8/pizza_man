import type {
  Addition,
  Drink,
  Ingredient,
  Category,
  MenuType,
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
  getCategories(): Promise<Category[]>;
  getMenuTypes(): Promise<MenuType[]>;
}