import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  CartItemData,
  CartItemAddition
} from "../types/cart.types";

interface AddPizzaInput {
  productId: string;
  productName: string;

  sizeId: string;
  sizeName: string;

  unitPrice: number;

  additions?: CartItemAddition[];

  quantity?: number;
}

interface AddPastaInput {
  productId: string;
  productName: string;

  pastaTypeId: string;
  pastaTypeName: string;

  unitPrice: number;

  additions?: CartItemAddition[];

  quantity?: number;
}

interface AddDrinkInput {
  productId: string;
  productName: string;

  unitPrice: number;

  quantity?: number;
}

interface AddPromotionInput {
  productId: string;
  productName: string;

  unitPrice: number;

  quantity?: number;
}

interface CartState {
  items: CartItemData[];

  hasHydrated: boolean;

  addPizza: (input: AddPizzaInput) => void;
  addPasta: (input: AddPastaInput) => void;
  addDrink: (input: AddDrinkInput) => void;
  addPromotion: (
    input: AddPromotionInput
  ) => void;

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

export const useCartStore =
  create<CartState>()(
    persist(
      (set, get) => ({
        items: [],

        hasHydrated: false,

        // ====================================================
        // ADD PIZZA
        // ====================================================

        addPizza: (input) => {
          const additions =
            input.additions ?? [];

          const itemId =
            createPizzaItemId(
              input.productId,
              input.sizeId,
              additions
            );

          const existingItem =
            get().items.find(
              (item) =>
                item.id === itemId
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

            type: "pizza",

            productId:
              input.productId,

            productName:
              input.productName,

            sizeId: input.sizeId,

            sizeName:
              input.sizeName,

            unitPrice:
              input.unitPrice,

            additions,

            quantity:
              input.quantity ?? 1
          };

          set((state) => ({
            items: [
              ...state.items,
              newItem
            ]
          }));
        },

        // ====================================================
        // ADD PASTA
        // ====================================================

        addPasta: (input) => {
          const additions =
            input.additions ?? [];

          const itemId =
            createPastaItemId(
              input.productId,
              input.pastaTypeId,
              additions
            );

          const existingItem =
            get().items.find(
              (item) =>
                item.id === itemId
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

            type: "pasta",

            productId:
              input.productId,

            productName:
              input.productName,

            pastaTypeId:
              input.pastaTypeId,

            pastaTypeName:
              input.pastaTypeName,

            unitPrice:
              input.unitPrice,

            additions,

            quantity:
              input.quantity ?? 1
          };

          set((state) => ({
            items: [
              ...state.items,
              newItem
            ]
          }));
        },

        // ====================================================
        // ADD DRINK
        // ====================================================

        addDrink: (input) => {
          const itemId =
            `drink-${input.productId}`;

          const existingItem =
            get().items.find(
              (item) =>
                item.id === itemId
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

            type: "drink",

            productId:
              input.productId,

            productName:
              input.productName,

            unitPrice:
              input.unitPrice,

            additions: [],

            quantity:
              input.quantity ?? 1
          };

          set((state) => ({
            items: [
              ...state.items,
              newItem
            ]
          }));
        },

        // ====================================================
        // ADD PROMOTION
        // ====================================================

        addPromotion: (input) => {
          const itemId =
            `promotion-${input.productId}`;

          const existingItem =
            get().items.find(
              (item) =>
                item.id === itemId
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

            productId:
              input.productId,

            productName:
              input.productName,

            unitPrice:
              input.unitPrice,

            additions: [],

            quantity:
              input.quantity ?? 1
          };

          set((state) => ({
            items: [
              ...state.items,
              newItem
            ]
          }));
        },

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
                (item) =>
                  item.quantity > 0
              )
          }));
        },

        // ====================================================
        // REMOVE ITEM
        // ====================================================

        removeItem: (itemId) => {
          set((state) => ({
            items: state.items.filter(
              (item) =>
                item.id !== itemId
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
                itemUnitTotal *
                  item.quantity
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
      }),

      // ======================================================
      // PERSIST
      // ======================================================

      {
        name: "pizzeria-cart",

        onRehydrateStorage: () => {
          return () => {
            useCartStore.setState({
              hasHydrated: true
            });
          };
        }
      }
    )
  );