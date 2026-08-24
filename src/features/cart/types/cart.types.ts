export type CartItemType =
  | "pizza"
  | "pasta"
  | "drink"
  | "promotion";

export interface CartItemAddition {
  id: string;
  name: string;
  price: number;
}

// ====================================================
// BASE — campos comunes a cualquier item del carrito
// ====================================================

interface BaseCartItemData {
  id: string;

  productId: string;
  productName: string;

  unitPrice: number;

  quantity: number;
}

// ====================================================
// VARIANTES — una por tipo de producto
// ====================================================

export interface PizzaCartItem extends BaseCartItemData {
  type: "pizza";

  sizeId: string;
  sizeName: string;

  additions: CartItemAddition[];
}

export interface PastaCartItem extends BaseCartItemData {
  type: "pasta";

  pastaTypeId: string;
  pastaTypeName: string;

  additions: CartItemAddition[];
}

export interface DrinkCartItem extends BaseCartItemData {
  type: "drink";
}

export interface PromotionCartItem extends BaseCartItemData {
  type: "promotion";
}

// ====================================================
// UNION DISCRIMINADA — el discriminante es `type`
// ====================================================

export type CartItemData =
  | PizzaCartItem
  | PastaCartItem
  | DrinkCartItem
  | PromotionCartItem;
