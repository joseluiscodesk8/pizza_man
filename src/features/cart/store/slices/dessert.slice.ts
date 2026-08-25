import type { StateCreator } from "zustand";

import type { DessertCartItem } from "../../types/cart.types";

import type {
  CartState,
  DessertCartSlice
} from "../../types/cart.state.types";

export const createDessertCartSlice: StateCreator<
  CartState,
  [],
  [],
  DessertCartSlice
> = (set, get) => ({
  addDessert: (input) => {
    const itemId = `dessert-${input.productId}`;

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

    const newItem: DessertCartItem = {
      id: itemId,

      type: "dessert",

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
