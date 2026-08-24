import type { StateCreator } from "zustand";

import type {
  CartItemAddition,
  PizzaCartItem
} from "../../types/cart.types";

import type {
  CartState,
  PizzaCartSlice
} from "../../types/cart.state.types";

function createPizzaItemId(
  productId: string,
  sizeId: string,
  additions: CartItemAddition[]
): string {
  const additionIds = additions
    .map((addition) => addition.id)
    .sort()
    .join("-");

  return [
    productId,
    sizeId,
    additionIds || "no-additions"
  ].join("-");
}

export const createPizzaCartSlice: StateCreator<
  CartState,
  [],
  [],
  PizzaCartSlice
> = (set, get) => ({
  addPizza: (input) => {
    const additions =
      input.additions ?? [];

    const itemId = createPizzaItemId(
      input.productId,
      input.sizeId,
      additions
    );

    const existingItem = get().items.find(
      (item) => item.id === itemId
    );

    if (existingItem) {
      set((state) => ({
        items: state.items.map(
          (item) =>
            item.id === itemId
              ? {
                  ...item,
                  quantity:
                    item.quantity +
                    (input.quantity ??
                      1)
                }
              : item
        )
      }));

      return;
    }

    const newItem: PizzaCartItem = {
      id: itemId,

      type: "pizza",

      productId: input.productId,

      productName: input.productName,

      sizeId: input.sizeId,

      sizeName: input.sizeName,

      unitPrice: input.unitPrice,

      additions,

      quantity: input.quantity ?? 1
    };

    set((state) => ({
      items: [...state.items, newItem]
    }));
  }
});