export interface Ingredient {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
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

export interface Drink {
  id: string;
  name: string;
  description?: string;
  image?: string;
  categoryId: string;
  price: number;
  available: boolean;
}

export interface Promotion {
  id: string;
  name: string;
  description: string;
  image?: string;
  categoryId: string;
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