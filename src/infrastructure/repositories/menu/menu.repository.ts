import type {
  Addition,
  Category,
  Drink,
  Ingredient,
  MenuType,
  Promotion,
  Specialty
} from "@/features/menu";

import type { PastaRepository } from "./pasta.repository";
import type { PizzaRepository } from "./pizza.repository";
import type { SpecialtyRepository } from "./specialty.repository";

export interface MenuRepository
  extends PizzaRepository,
    PastaRepository,
    SpecialtyRepository {
  getIngredients(): Promise<Ingredient[]>;
  getDrinks(): Promise<Drink[]>;
  getPromotions(): Promise<Promotion[]>;
  getSpecialties(): Promise<Specialty[]>;
  getAdditions(): Promise<Addition[]>;
  getCategories(): Promise<Category[]>;
  getMenuTypes(): Promise<MenuType[]>;
}