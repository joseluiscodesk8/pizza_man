"use client";

import Link from "next/link";

import styles from "../../../styles/index.module.scss";

import type {
  Addition,
  Drink,
  PizzaDetails,
  Promotion
} from "@/features/menu";

import { useCartStore } from "@/features/cart";

import { DrinkCard } from "./DrinkCard";
import { PizzaCard } from "./PizzaCard";
import { PromotionCard } from "./PromotionCard";

interface MenuProps {
  pizzas: PizzaDetails[];
  drinks: Drink[];
  promotions: Promotion[];
  additions: Addition[];
}

export function Menu({
  pizzas,
  drinks,
  promotions,
  additions
}: MenuProps) {
  const addPizza = useCartStore(
    (state) => state.addPizza
  );

  const addDrink = useCartStore(
    (state) => state.addDrink
  );

  const addPromotion = useCartStore(
    (state) => state.addPromotion
  );

  const handleAddPizza = (item: {
    pizzaId: string;
    sizeId: string;
    additionIds: string[];
    quantity: number;
  }) => {
    const pizza = pizzas.find(
      (pizza) => pizza.id === item.pizzaId
    );

    if (!pizza) {
      return;
    }

    const price = pizza.prices.find(
      (price) => price.sizeId === item.sizeId
    );

    if (!price) {
      return;
    }

    const size = pizza.sizes.find(
      (size) => size.id === item.sizeId
    );

    if (!size) {
      return;
    }

    const selectedAdditions =
      item.additionIds
        .map((additionId) =>
          additions.find(
            (addition) =>
              addition.id === additionId
          )
        )
        .filter(
          (
            addition
          ): addition is Addition =>
            addition !== undefined
        )
        .map((addition) => ({
          id: addition.id,
          name: addition.name,
          price: addition.price
        }));

    addPizza({
      productId: pizza.id,
      productName: pizza.name,

      sizeId: size.id,
      sizeName: size.name,

      unitPrice: price.price,

      additions: selectedAdditions,

      quantity: item.quantity
    });
  };

  const handleAddDrink = (
    drinkId: string
  ) => {
    const drink = drinks.find(
      (item) => item.id === drinkId
    );

    if (!drink) {
      return;
    }

    addDrink({
      productId: drink.id,
      productName: drink.name,
      unitPrice: drink.price
    });
  };

  const handleAddPromotion = (
    promotionId: string
  ) => {
    const promotion = promotions.find(
      (item) => item.id === promotionId
    );

    if (!promotion) {
      return;
    }

    addPromotion({
      productId: promotion.id,
      productName: promotion.name,
      unitPrice: promotion.price
    });
  };

  return (
    <main className={styles.menu}>
      <h1>Menú</h1>

      <Link href="/cart">
        🛒 Ver carrito
      </Link>

      {/* =====================================================
          PIZZAS
          ===================================================== */}

      <section className={styles.section}>
        <h2>Pizzas</h2>

        <div className={styles.products}>
          {pizzas.map((pizza) => (
            <PizzaCard
              key={pizza.id}
              pizza={pizza}
              additions={additions}
              onAdd={handleAddPizza}
            />
          ))}
        </div>
      </section>

      {/* =====================================================
          BEBIDAS
          ===================================================== */}

      <section className={styles.section}>
        <h2>Bebidas</h2>

        <div className={styles.products}>
          {drinks.map((drink) => (
            <DrinkCard
              key={drink.id}
              drink={drink}
              onAdd={handleAddDrink}
            />
          ))}
        </div>
      </section>

      {/* =====================================================
          PROMOCIONES
          ===================================================== */}

      <section className={styles.section}>
        <h2>Promociones</h2>

        <div className={styles.products}>
          {promotions.map((promotion) => (
            <PromotionCard
              key={promotion.id}
              promotion={promotion}
              onAdd={handleAddPromotion}
            />
          ))}
        </div>
      </section>
    </main>
  );
}