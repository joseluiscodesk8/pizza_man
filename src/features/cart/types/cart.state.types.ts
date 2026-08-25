import type {
  CartItemAddition,
  CartItemData
} from "../types/cart.types";

// ====================================================
// ITEMS (estado base: lista de items, hidratación,
// acciones genéricas sobre cualquier item del carrito)
// ====================================================

export interface ItemsSlice {
  items: CartItemData[];

  hasHydrated: boolean;

  increaseQuantity: (
    itemId: string
  ) => void;

  decreaseQuantity: (
    itemId: string
  ) => void;

  removeItem: (
    itemId: string
  ) => void;

  clearCart: () => void;

  getSubtotal: () => number;
  getTotalItems: () => number;
}

// ====================================================
// PIZZA
// ====================================================

export interface AddPizzaInput {
  productId: string;
  productName: string;

  sizeId: string;
  sizeName: string;

  unitPrice: number;

  additions?: CartItemAddition[];

  quantity?: number;
}

export interface PizzaCartSlice {
  addPizza: (input: AddPizzaInput) => void;
}

// ====================================================
// PASTA
// ====================================================

export interface AddPastaInput {
  productId: string;
  productName: string;

  pastaTypeId: string;
  pastaTypeName: string;

  unitPrice: number;

  additions?: CartItemAddition[];

  quantity?: number;
}

export interface PastaCartSlice {
  addPasta: (input: AddPastaInput) => void;
}

// ====================================================
// DRINK
// ====================================================

export interface AddDrinkInput {
  productId: string;
  productName: string;

  unitPrice: number;

  quantity?: number;
}

export interface DrinkCartSlice {
  addDrink: (input: AddDrinkInput) => void;
}

// ====================================================
// PROMOTION
// ====================================================

export interface AddPromotionInput {
  productId: string;
  productName: string;

  unitPrice: number;

  quantity?: number;
}

export interface PromotionCartSlice {
  addPromotion: (
    input: AddPromotionInput
  ) => void;
}

// ====================================================
// SPECIALTY
// ====================================================

export interface AddSpecialtyInput {
  productId: string;
  productName: string;

  unitPrice: number;

  additions?: CartItemAddition[];

  quantity?: number;
}

export interface SpecialtyCartSlice {
  addSpecialty: (
    input: AddSpecialtyInput
  ) => void;
}

// ====================================================
// DESSERT
// ====================================================

export interface AddDessertInput {
  productId: string;
  productName: string;

  unitPrice: number;

  quantity?: number;
}

export interface DessertCartSlice {
  addDessert: (input: AddDessertInput) => void;
}

// ====================================================
// COMBINADO — lo que finalmente expone useCartStore
// ====================================================

export type CartState =
  ItemsSlice &
    PizzaCartSlice &
    PastaCartSlice &
    DrinkCartSlice &
    PromotionCartSlice &
    SpecialtyCartSlice &
    DessertCartSlice;