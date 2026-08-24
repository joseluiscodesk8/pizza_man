import type { StateCreator } from "zustand";

import type { CartItemData } from "../../types/cart.types";

import type {
  CartState,
  PromotionCartSlice
} from "../../types/cart.state.types";

export const createPromotionCartSlice: StateCreator<
  CartState,
  [],
  [],
  PromotionCartSlice
> = (set, get) => ({
  addPromotion: (input) => {
    const itemId = `promotion-${input.productId}`;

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

    const newItem: CartItemData = {
      id: itemId,

      type: "promotion",

      productId: input.productId,

      productName: input.productName,

      unitPrice: input.unitPrice,

      additions: [],

      quantity: input.quantity ?? 1
    };

    set((state) => ({
      items: [...state.items, newItem]
    }));
  }
});