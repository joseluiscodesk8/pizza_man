import type { Ingredient } from "./shared.types";

export interface Size {
  id: string;
  name: string;
  description?: string;
  diameterCm: number;
  priceModifier: number;
  available: boolean;
}

export interface PizzaPrice {
  sizeId: string;
  price: number;
}

export interface Pizza {
  id: string;
  name: string;
  description: string;
  image?: string;
  categoryId: string;
  ingredientIds: string[];
  available: boolean;
  featured: boolean;
  prices: PizzaPrice[];
}

export interface PizzaDetails extends Pizza {
  ingredients: Ingredient[];
  sizes: Size[];
}