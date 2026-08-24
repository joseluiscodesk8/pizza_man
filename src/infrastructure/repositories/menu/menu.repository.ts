import type {
  Addition,
  Category,
  Drink,
  Ingredient,
  MenuType,
  Promotion
} from "@/features/menu";

import type { PastaRepository } from "./pasta.repository";
import type { PizzaRepository } from "./pizza.repository";

export interface MenuRepository
  extends PizzaRepository,
    PastaRepository {
  getIngredients(): Promise<Ingredient[]>;
  getDrinks(): Promise<Drink[]>;
  getPromotions(): Promise<Promotion[]>;
  getAdditions(): Promise<Addition[]>;
  getCategories(): Promise<Category[]>;
  getMenuTypes(): Promise<MenuType[]>;
}