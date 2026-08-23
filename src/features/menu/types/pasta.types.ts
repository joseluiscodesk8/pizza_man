import type { Ingredient } from "./shared.types";

export interface PastaType {
  id: string;
  name: string;
  description?: string;
  available: boolean;
}

export interface Pasta {
  id: string;
  name: string;
  description: string;
  image?: string;
  categoryId: string;
  ingredientIds: string[];
  pastaTypeIds: string[];
  available: boolean;
  featured: boolean;
  price: number;
}

export interface PastaDetails extends Pasta {
  ingredients: Ingredient[];
  pastaTypes: PastaType[];
}