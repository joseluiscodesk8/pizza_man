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

export interface CartItemData {
  id: string;
  type: CartItemType;

  productId: string;
  productName: string;

  sizeId?: string;
  sizeName?: string;

  pastaTypeId?: string;
  pastaTypeName?: string;

  unitPrice: number;

  additions: CartItemAddition[];

  quantity: number;
}