import type { StateCreator } from "zustand";

import type { DrinkCartItem } from "../../types/cart.types";

import type {
  CartState,
  DrinkCartSlice
} from "../../types/cart.state.types";

export const createDrinkCartSlice: StateCreator<
  CartState,
  [],
  [],
  DrinkCartSlice
> = (set, get) => ({
  addDrink: (input) => {
    const itemId = `drink-${input.productId}`;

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

    const newItem: DrinkCartItem = {
      id: itemId,

      type: "drink",

      productId: input.productId,

      productName: input.productName,

      unitPrice: input.unitPrice,

      quantity: input.quantity ?? 1
    };

    set((state) => ({
      items: [...state.items, newItem]
    }));
  }
});