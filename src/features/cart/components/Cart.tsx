"use client";

import { useRouter } from "next/navigation";

import { useCartStore } from "@/features/cart";

import styles from "@/styles/index.module.scss";

import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function Cart() {
  const router = useRouter();

  const items = useCartStore(
    (state) => state.items
  );

  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );

  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );

  const removeItem = useCartStore(
    (state) => state.removeItem
  );

  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  const getSubtotal = useCartStore(
    (state) => state.getSubtotal
  );

  const getTotalItems = useCartStore(
    (state) => state.getTotalItems
  );

  const subtotal = getSubtotal();
  const totalItems = getTotalItems();

  if (items.length === 0) {
    return (
      <main className={styles.cart}>
        <h1>Carrito</h1>

        <section className={styles.emptyCart}>
          <p>Tu carrito está vacío.</p>

          <button
            type="button"
            onClick={() => router.push("/menu")}
          >
            Ir al menú
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.cart}>
      <h1>Carrito</h1>

      <section className={styles.items}>
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeItem}
          />
        ))}
      </section>

      <CartSummary
        totalItems={totalItems}
        subtotal={subtotal}
      />

      <nav aria-label="Acciones del carrito" className={styles.actions}>
        <button
          type="button"
          onClick={() => router.push("/menu")}
        >
          Seguir comprando
        </button>

        <button
          type="button"
          onClick={clearCart}
        >
          Vaciar carrito
        </button>

        <button
          type="button"
          onClick={() =>
            router.push("/checkout")
          }
        >
          Continuar al checkout
        </button>
      </nav>
    </main>
  );
}