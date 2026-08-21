"use client";

import { useMemo, useState } from "react";

import Link from "next/link";

import styles from "../../../styles/index.module.scss";

import type {
  Addition,
  Category,
  Drink,
  MenuType,
  PizzaDetails,
  Promotion
} from "@/features/menu";

import { useCartStore } from "@/features/cart";

import { CategoryNav } from "./CategoryNav";
import { DrinkCard } from "./DrinkCard";
import { MenuTypeNav } from "./MenuTypeNav";
import { PizzaCard } from "./PizzaCard";
import { PromotionCard } from "./PromotionCard";

interface MenuProps {
  pizzas: PizzaDetails[];
  drinks: Drink[];
  promotions: Promotion[];
  additions: Addition[];
  categories: Category[];
  menuTypes: MenuType[];
}

export function Menu({
  pizzas,
  drinks,
  promotions,
  additions,
  categories,
  menuTypes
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

  // =====================================================
  // NAVEGACIÓN DE TIPOS Y CATEGORÍAS
  // =====================================================

  const availableTypes = useMemo(
    () =>
      menuTypes.filter(
        (menuType) => menuType.available
      ),
    [menuTypes]
  );

  const [selectedTypeId, setSelectedTypeId] =
    useState(() => availableTypes[0]?.id ?? "");

  const categoriesForType = useMemo(
    () =>
      categories.filter(
        (category) =>
          category.typeId === selectedTypeId
      ),
    [categories, selectedTypeId]
  );

  const [
    selectedCategoryId,
    setSelectedCategoryId
  ] = useState(
    () => categoriesForType[0]?.id ?? ""
  );

  function handleSelectType(typeId: string) {
    setSelectedTypeId(typeId);

    const firstCategoryOfType = categories.find(
      (category) => category.typeId === typeId
    );

    setSelectedCategoryId(
      firstCategoryOfType?.id ?? ""
    );
  }

  const selectedCategory = categoriesForType.find(
    (category) => category.id === selectedCategoryId
  );

  // TODO: cuando agregues un nuevo tipo de menú (ej. "hamburguesas"),
  // extiende esta condición para mostrar su propio arreglo de productos
  // (necesitarás recibirlo como prop, ej. burgers, y su propia card).
  const pizzasToShow =
    selectedTypeId === "pizza"
      ? pizzas.filter(
          (pizza) =>
            pizza.categoryId === selectedCategoryId
        )
      : [];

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
          NAVEGACIÓN: TIPO DE MENÚ + CATEGORÍA
          ===================================================== */}

      <MenuTypeNav
        menuTypes={availableTypes}
        selectedTypeId={selectedTypeId}
        onSelect={handleSelectType}
      />

      <CategoryNav
        categories={categoriesForType}
        selectedCategoryId={selectedCategoryId}
        onSelect={setSelectedCategoryId}
      />

      {/* =====================================================
          PIZZAS (filtradas por categoría seleccionada)
          ===================================================== */}

      <section className={styles.section}>
        <h2>
          {selectedCategory?.name ?? "Pizzas"}
        </h2>

        {pizzasToShow.length === 0 ? (
          <p>
            No hay productos disponibles en esta
            categoría todavía.
          </p>
        ) : (
          <div className={styles.products}>
            {pizzasToShow.map((pizza) => (
              <PizzaCard
                key={pizza.id}
                pizza={pizza}
                additions={additions}
                onAdd={handleAddPizza}
              />
            ))}
          </div>
        )}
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