import type { StateCreator } from "zustand";

import type {
  CartState,
  ItemsSlice
} from "../../types/cart.state.types";

export const createItemsSlice: StateCreator<
  CartState,
  [],
  [],
  ItemsSlice
> = (set, get) => ({
  items: [],

  hasHydrated: false,

  // ====================================================
  // INCREASE QUANTITY
  // ====================================================

  increaseQuantity: (itemId) => {
    set((state) => ({
      items: state.items.map(
        (item) =>
          item.id === itemId
            ? {
                ...item,
                quantity:
                  item.quantity + 1
              }
            : item
      )
    }));
  },

  // ====================================================
  // DECREASE QUANTITY
  // ====================================================

  decreaseQuantity: (itemId) => {
    set((state) => ({
      items: state.items
        .map((item) =>
          item.id === itemId
            ? {
                ...item,
                quantity:
                  item.quantity - 1
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    }));
  },

  // ====================================================
  // REMOVE ITEM
  // ====================================================

  removeItem: (itemId) => {
    set((state) => ({
      items: state.items.filter(
        (item) => item.id !== itemId
      )
    }));
  },

  // ====================================================
  // CLEAR CART
  // ====================================================

  clearCart: () => {
    set({
      items: []
    });
  },

  // ====================================================
  // SUBTOTAL
  // ====================================================

  getSubtotal: () => {
    return get().items.reduce(
      (total, item) => {
        const additionsTotal =
          item.additions.reduce(
            (
              additionTotal,
              addition
            ) =>
              additionTotal +
              addition.price,
            0
          );

        const itemUnitTotal =
          item.unitPrice +
          additionsTotal;

        return (
          total +
          itemUnitTotal * item.quantity
        );
      },
      0
    );
  },

  // ====================================================
  // TOTAL ITEMS
  // ====================================================

  getTotalItems: () => {
    return get().items.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );
  }
});