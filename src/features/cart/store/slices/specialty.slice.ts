import type { StateCreator } from "zustand";

import type {
  CartItemAddition,
  SpecialtyCartItem
} from "../../types/cart.types";

import type {
  CartState,
  SpecialtyCartSlice
} from "../../types/cart.state.types";

function createSpecialtyItemId(
  productId: string,
  additions: CartItemAddition[]
): string {
  const additionIds = additions
    .map((addition) => addition.id)
    .sort()
    .join("-");

  return [
    productId,
    additionIds || "no-additions"
  ].join("-");
}

export const createSpecialtyCartSlice: StateCreator<
  CartState,
  [],
  [],
  SpecialtyCartSlice
> = (set, get) => ({
  addSpecialty: (input) => {
    const additions =
      input.additions ?? [];

    const itemId = createSpecialtyItemId(
      input.productId,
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

    const newItem: SpecialtyCartItem = {
      id: itemId,

      type: "specialty",

      productId: input.productId,

      productName: input.productName,

      unitPrice: input.unitPrice,

      additions,

      quantity: input.quantity ?? 1
    };

    set((state) => ({
      items: [...state.items, newItem]
    }));
  }
});
