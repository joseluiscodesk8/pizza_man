import type { StateCreator } from "zustand";

import type {
  CartItemAddition,
  PastaCartItem
} from "../../types/cart.types";

import type {
  CartState,
  PastaCartSlice
} from "../../types/cart.state.types";

function createPastaItemId(
  productId: string,
  pastaTypeId: string,
  additions: CartItemAddition[]
): string {
  const additionIds = additions
    .map((addition) => addition.id)
    .sort()
    .join("-");

  return [
    productId,
    pastaTypeId,
    additionIds || "no-additions"
  ].join("-");
}

export const createPastaCartSlice: StateCreator<
  CartState,
  [],
  [],
  PastaCartSlice
> = (set, get) => ({
  addPasta: (input) => {
    const additions =
      input.additions ?? [];

    const itemId = createPastaItemId(
      input.productId,
      input.pastaTypeId,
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

    const newItem: PastaCartItem = {
      id: itemId,

      type: "pasta",

      productId: input.productId,

      productName: input.productName,

      pastaTypeId: input.pastaTypeId,

      pastaTypeName:
        input.pastaTypeName,

      unitPrice: input.unitPrice,

      additions,

      quantity: input.quantity ?? 1
    };

    set((state) => ({
      items: [...state.items, newItem]
    }));
  }
});