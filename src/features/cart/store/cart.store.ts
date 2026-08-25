import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartState } from "../types/cart.state.types";

import { createDessertCartSlice } from "./slices/dessert.slice";
import { createDrinkCartSlice } from "./slices/drink.slice";
import { createItemsSlice } from "./slices/items.slice";
import { createPastaCartSlice } from "./slices/pasta.slice";
import { createPizzaCartSlice } from "./slices/pizza.slice";
import { createPromotionCartSlice } from "./slices/promotion.slice";
import { createSpecialtyCartSlice } from "./slices/specialty.slice";

export const useCartStore =
  create<CartState>()(
    persist(
      (...args) => ({
        ...createItemsSlice(...args),
        ...createPizzaCartSlice(...args),
        ...createPastaCartSlice(...args),
        ...createDrinkCartSlice(...args),
        ...createPromotionCartSlice(
          ...args
        ),
        ...createSpecialtyCartSlice(
          ...args
        ),
        ...createDessertCartSlice(
          ...args
        )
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