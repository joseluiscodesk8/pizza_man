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

import { PastaService } from "./pasta.service";
import { PizzaService } from "./pizza.service";

export class MenuService {
  private readonly pizzaService: PizzaService;
  private readonly pastaService: PastaService;

  constructor(private readonly repository: MenuRepository) {
    this.pizzaService = new PizzaService(repository);
    this.pastaService = new PastaService(repository);
  }

  // ====================================================
  // PIZZA (delegado a PizzaService)
  // ====================================================

  async getPizzas(): Promise<Pizza[]> {
    return this.pizzaService.getPizzas();
  }

  async getAvailablePizzas(): Promise<Pizza[]> {
    return this.pizzaService.getAvailablePizzas();
  }

  async getSizes(): Promise<Size[]> {
    return this.pizzaService.getSizes();
  }

  async getPizzaDetails(): Promise<PizzaDetails[]> {
    return this.pizzaService.getPizzaDetails();
  }

  // ====================================================
  // PASTA (delegado a PastaService)
  // ====================================================

  async getPastas(): Promise<Pasta[]> {
    return this.pastaService.getPastas();
  }

  async getPastaTypes(): Promise<PastaType[]> {
    return this.pastaService.getPastaTypes();
  }

  async getPastaDetails(): Promise<PastaDetails[]> {
    return this.pastaService.getPastaDetails();
  }

  // ====================================================
  // COMPARTIDO (sin lógica propia, pasa directo al repositorio)
  // ====================================================

  async getIngredients(): Promise<Ingredient[]> {
    return this.repository.getIngredients();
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
}

export function createMenuService(): MenuService {
  const repository = new JsonMenuRepository();

  return new MenuService(repository);
}