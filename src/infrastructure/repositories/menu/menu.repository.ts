import type {
  Addition,
  Category,
  Dessert,
  Drink,
  Ingredient,
  MenuType,
  Promotion,
  Specialty
} from "@/features/menu";

import type { DessertRepository } from "./dessert.repository";
import type { PastaRepository } from "./pasta.repository";
import type { PizzaRepository } from "./pizza.repository";
import type { SpecialtyRepository } from "./specialty.repository";

export interface MenuRepository
  extends PizzaRepository,
    PastaRepository,
    SpecialtyRepository,
    DessertRepository {
  getIngredients(): Promise<Ingredient[]>;
  getDrinks(): Promise<Drink[]>;
  getPromotions(): Promise<Promotion[]>;
  getSpecialties(): Promise<Specialty[]>;
  getDesserts(): Promise<Dessert[]>;
  getAdditions(): Promise<Addition[]>;
  getCategories(): Promise<Category[]>;
  getMenuTypes(): Promise<MenuType[]>;
}