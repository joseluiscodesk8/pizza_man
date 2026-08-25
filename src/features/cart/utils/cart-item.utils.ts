import type {
  CartItemAddition,
  CartItemData
} from "../types/cart.types";

// ====================================================
// ADDITIONS — pizza, pasta y specialty tienen adiciones
// ====================================================

export function getItemAdditions(
  item: CartItemData
): CartItemAddition[] {
  if (
    item.type === "pizza" ||
    item.type === "pasta" ||
    item.type === "specialty"
  ) {
    return item.additions;
  }

  return [];
}

// ====================================================
// TOTALES — precio unitario y total por cantidad
// ====================================================

export function getItemUnitTotal(
  item: CartItemData
): number {
  const additionsTotal = getItemAdditions(
    item
  ).reduce(
    (total, addition) =>
      total + addition.price,
    0
  );

  return item.unitPrice + additionsTotal;
}

export function getItemTotal(
  item: CartItemData
): number {
  return (
    getItemUnitTotal(item) * item.quantity
  );
}
