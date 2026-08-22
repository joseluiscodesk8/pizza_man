export interface Ingredient {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  available: boolean;
}

export interface Size {
  id: string;
  name: string;
  description?: string;
  diameterCm: number;
  priceModifier: number;
  available: boolean;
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

export interface PizzaPrice {
  sizeId: string;
  price: number;
}

export interface Drink {
  id: string;
  name: string;
  description?: string;
  image?: string;
  price: number;
  available: boolean;
}

export interface Addition {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  available: boolean;
}

export interface Promotion {
  id: string;
  name: string;
  description: string;
  image?: string;
  price: number;
  available: boolean;
  items: PromotionItem[];
}

export interface PromotionItem {
  type: "pizza" | "drink" | "addition";
  itemId: string;
  quantity: number;
  sizeId?: string;
}

export interface PizzaDetails extends Pizza {
  ingredients: Ingredient[];
  sizes: Size[];
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  typeId: string;
}

export interface MenuType {
  id: string;
  name: string;
  description?: string;
  available: boolean;
}
// =====================================================
// PASTA
// A diferencia de la pizza, la pasta tiene un precio único
// (no varía por tamaño). Lo que el cliente elige es el
// "tipo de pasta" (espagueti, fettuccine, etc.), que no
// afecta el precio.
// =====================================================
 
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