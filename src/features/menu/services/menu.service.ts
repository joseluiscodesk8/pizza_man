import type {
  Addition,
  Category,
  Dessert,
  Drink,
  Ingredient,
  MenuType,
  Pasta,
  PastaDetails,
  PastaType,
  Pizza,
  PizzaDetails,
  Promotion,
  Size,
  Specialty
} from "@/features/menu";

import {
  JsonMenuRepository
} from "@/infrastructure/repositories";

import type { MenuRepository } from "@/infrastructure/repositories/menu/menu.repository";

import { DessertService } from "./dessert.service";
import { PastaService } from "./pasta.service";
import { PizzaService } from "./pizza.service";
import { SpecialtyService } from "./specialty.service";

// ====================================================
// DATOS DE LA PÁGINA DEL MENÚ — todo lo que page.tsx
// necesita en una sola llamada
// ====================================================

export interface MenuPageData {
  pizzas: PizzaDetails[];
  pastas: PastaDetails[];
  specialties: Specialty[];
  drinks: Drink[];
  promotions: Promotion[];
  desserts: Dessert[];
  additions: Addition[];
  extras: Addition[];
  categories: Category[];
  menuTypes: MenuType[];
}

export class MenuService {
  private readonly pizzaService: PizzaService;
  private readonly pastaService: PastaService;
  private readonly specialtyService: SpecialtyService;
  private readonly dessertService: DessertService;

  constructor(private readonly repository: MenuRepository) {
    this.pizzaService = new PizzaService(repository);
    this.pastaService = new PastaService(repository);
    this.specialtyService = new SpecialtyService(repository);
    this.dessertService = new DessertService(repository);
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
  // ESPECIALIDADES (delegado a SpecialtyService)
  // ====================================================

  async getSpecialties(): Promise<Specialty[]> {
    return this.specialtyService.getSpecialties();
  }

  async getExtras(): Promise<Addition[]> {
    return this.specialtyService.getExtras();
  }

  // ====================================================
  // POSTRES (delegado a DessertService)
  // ====================================================

  async getDesserts(): Promise<Dessert[]> {
    return this.dessertService.getDesserts();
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

  // ====================================================
  // PÁGINA DEL MENÚ — agrega aquí cada Promise.all nuevo
  // cuando agregues un tipo de producto (page.tsx no cambia)
  // ====================================================

  async getMenuPageData(): Promise<MenuPageData> {
    const [
      pizzas,
      pastas,
      specialties,
      drinks,
      promotions,
      desserts,
      additions,
      extras,
      categories,
      menuTypes
    ] = await Promise.all([
      this.getPizzaDetails(),
      this.getPastaDetails(),
      this.getSpecialties(),
      this.getDrinks(),
      this.getPromotions(),
      this.getDesserts(),
      this.getAdditions(),
      this.getExtras(),
      this.getCategories(),
      this.getMenuTypes()
    ]);

    return {
      pizzas,
      pastas,
      specialties,
      drinks,
      promotions,
      desserts,
      additions,
      extras,
      categories,
      menuTypes
    };
  }
}

export function createMenuService(): MenuService {
  const repository = new JsonMenuRepository();

  return new MenuService(repository);
}