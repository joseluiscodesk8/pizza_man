"use client";

import { useMemo, useState } from "react";

import { AnimatePresence, motion, type Variants } from "motion/react";

import styles from "@/styles/index.module.scss";

import type {
  Addition,
  MenuPageData
} from "@/features/menu";

import { useCartStore } from "@/features/cart";

import { CategoryNav } from "./shared/CategoryNav";
import { DessertCard } from "./dessert/DessertCard";
import { DrinkCard } from "./shared/DrinkCard";
import { MenuTypeNav } from "./shared/MenuTypeNav";
import { PastaCard } from "./pasta/PastaCard";
import { PizzaCard } from "./pizza/PizzaCard";
import { PromotionCard } from "./shared/PromotionCard";
import { SpecialtyCard } from "./specialty/SpecialtyCard";

type MenuProps = MenuPageData;

export function Menu({
  pizzas,
  pastas,
  specialties,
  drinks,
  promotions,
  desserts,
  additions,
  extras,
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

  const addPasta = useCartStore(
    (state) => state.addPasta
  );

  const addSpecialty = useCartStore(
    (state) => state.addSpecialty
  );

  const addDessert = useCartStore(
    (state) => state.addDessert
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

  // TODO: cuando agregues un tercer tipo de menú (ej. "hamburguesas"),
  // agrega otra rama aquí siguiendo el mismo patrón que pizza/pasta.
  const pizzasToShow =
    selectedTypeId === "pizza"
      ? pizzas.filter(
          (pizza) =>
            pizza.categoryId === selectedCategoryId
        )
      : [];

  const pastasToShow =
    selectedTypeId === "pasta"
      ? pastas.filter(
          (pasta) =>
            pasta.categoryId === selectedCategoryId
        )
      : [];

  const drinksToShow =
    selectedTypeId === "drink"
      ? drinks.filter(
          (drink) =>
            drink.categoryId === selectedCategoryId
        )
      : [];

  const promotionsToShow =
    selectedTypeId === "promotion"
      ? promotions.filter(
          (promotion) =>
            promotion.categoryId ===
            selectedCategoryId
        )
      : [];

  const specialtiesToShow =
    selectedTypeId === "specialty"
      ? specialties.filter(
          (specialty) =>
            specialty.categoryId ===
            selectedCategoryId
        )
      : [];

  const dessertsToShow =
    selectedTypeId === "dessert"
      ? desserts.filter(
          (dessert) =>
            dessert.categoryId ===
            selectedCategoryId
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

  // NOTA: análogo a handleAddPizza, pero sin size (la pasta tiene
  // precio único). Ajusta la forma del payload a lo que espere
  // tu addPasta real una vez me compartas el store.
  const handleAddPasta = (item: {
    pastaId: string;
    pastaTypeId: string;
    additionIds: string[];
    quantity: number;
  }) => {
    const pasta = pastas.find(
      (pasta) => pasta.id === item.pastaId
    );

    if (!pasta) {
      return;
    }

    const pastaType = pasta.pastaTypes.find(
      (pastaType) =>
        pastaType.id === item.pastaTypeId
    );

    if (!pastaType) {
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

    addPasta({
      productId: pasta.id,
      productName: pasta.name,

      pastaTypeId: pastaType.id,
      pastaTypeName: pastaType.name,

      unitPrice: pasta.price,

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

  const handleAddSpecialty = (item: {
    specialtyId: string;
    additionIds: string[];
    quantity: number;
  }) => {
    const specialty = specialties.find(
      (s) => s.id === item.specialtyId
    );

    if (!specialty) {
      return;
    }

    const selectedAdditions =
      item.additionIds
        .map((additionId) =>
          extras.find(
            (extra) =>
              extra.id === additionId
          )
        )
        .filter(
          (
            extra
          ): extra is Addition =>
            extra !== undefined
        )
        .map((extra) => ({
          id: extra.id,
          name: extra.name,
          price: extra.price
        }));

    addSpecialty({
      productId: specialty.id,
      productName: specialty.name,

      unitPrice: specialty.price,

      additions: selectedAdditions,

      quantity: item.quantity
    });
  };

  const handleAddDessert = (
    dessertId: string
  ) => {
    const dessert = desserts.find(
      (item) => item.id === dessertId
    );

    if (!dessert) {
      return;
    }

    addDessert({
      productId: dessert.id,
      productName: dessert.name,
      unitPrice: dessert.price
    });
  };

  const sectionVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.4,
        ease: "easeOut",

        staggerChildren: 0.08,
      },
    },

    exit: {
      opacity: 0,
      y: -20,

      transition: {
        duration: 0.25,
        ease: "easeIn",
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
    },

    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <main id="main-content" className={styles.menu}>
      <h1>Menú</h1>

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

      <AnimatePresence mode="wait">
      {/* =====================================================
          PIZZAS (solo si el tipo seleccionado es "pizza")
          ===================================================== */}

      {selectedTypeId === "pizza" && (
        <motion.section
          key="pizza"
          role="tabpanel"
          id={`panel-type-${selectedTypeId}`}
          aria-labelledby={`tab-type-${selectedTypeId}`}
          className={styles.section}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2>
            {selectedCategory?.name ?? "Pizzas"}
          </h2>

          {pizzasToShow.length === 0 ? (
            <p>
              No hay productos disponibles en esta
              categoría todavía.
            </p>
          ) : (
            <ul className={styles.products}>
              {pizzasToShow.map((pizza) => (
                <motion.li key={pizza.id} variants={itemVariants}>
                  <PizzaCard
                    pizza={pizza}
                    additions={additions}
                    onAdd={handleAddPizza}
                  />
                </motion.li>
              ))}
            </ul>
          )}
        </motion.section>
      )}

      {/* =====================================================
          PASTAS (solo si el tipo seleccionado es "pasta")
          ===================================================== */}

      {selectedTypeId === "pasta" && (
        <motion.section
          key="pasta"
          role="tabpanel"
          id={`panel-type-${selectedTypeId}`}
          aria-labelledby={`tab-type-${selectedTypeId}`}
          className={styles.section}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2>
            {selectedCategory?.name ?? "Pastas"}
          </h2>

          {pastasToShow.length === 0 ? (
            <p>
              No hay productos disponibles en esta
              categoría todavía.
            </p>
          ) : (
            <ul className={styles.products}>
              {pastasToShow.map((pasta) => (
                <motion.li key={pasta.id} variants={itemVariants}>
                  <PastaCard
                    pasta={pasta}
                    additions={additions}
                    onAdd={handleAddPasta}
                  />
                </motion.li>
              ))}
            </ul>
          )}
        </motion.section>
      )}

      {/* =====================================================
          ESPECIALIDADES (solo si el tipo seleccionado es "specialty")
          ===================================================== */}

      {selectedTypeId === "specialty" && (
        <motion.section
          key="specialty"
          role="tabpanel"
          id={`panel-type-${selectedTypeId}`}
          aria-labelledby={`tab-type-${selectedTypeId}`}
          className={styles.section}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2>
            {selectedCategory?.name ?? "Especiales del Man"}
          </h2>

          {specialtiesToShow.length === 0 ? (
            <p>
              No hay productos disponibles en esta
              categoría todavía.
            </p>
          ) : (
            <ul className={styles.products}>
              {specialtiesToShow.map((specialty) => (
                <motion.li key={specialty.id} variants={itemVariants}>
                  <SpecialtyCard
                    specialty={specialty}
                    extras={extras}
                    onAdd={handleAddSpecialty}
                  />
                </motion.li>
              ))}
            </ul>
          )}
        </motion.section>
      )}

      {/* =====================================================
          BEBIDAS (solo si el tipo seleccionado es "drink")
          ===================================================== */}

      {selectedTypeId === "drink" && (
        <motion.section
          key="drink"
          role="tabpanel"
          id={`panel-type-${selectedTypeId}`}
          aria-labelledby={`tab-type-${selectedTypeId}`}
          className={styles.section}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2>
            {selectedCategory?.name ?? "Bebidas"}
          </h2>

          {drinksToShow.length === 0 ? (
            <p>
              No hay productos disponibles en esta
              categoría todavía.
            </p>
          ) : (
            <ul className={styles.products}>
              {drinksToShow.map((drink) => (
                <motion.li key={drink.id} variants={itemVariants}>
                  <DrinkCard
                    drink={drink}
                    onAdd={handleAddDrink}
                  />
                </motion.li>
              ))}
            </ul>
          )}
        </motion.section>
      )}

      {/* =====================================================
          PROMOCIONES (solo si el tipo seleccionado es "promotion")
          ===================================================== */}

      {selectedTypeId === "promotion" && (
        <motion.section
          key="promotion"
          role="tabpanel"
          id={`panel-type-${selectedTypeId}`}
          aria-labelledby={`tab-type-${selectedTypeId}`}
          className={styles.section}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2>
            {selectedCategory?.name ?? "Promociones"}
          </h2>

          {promotionsToShow.length === 0 ? (
            <p>
              No hay productos disponibles en esta
              categoría todavía.
            </p>
          ) : (
            <ul className={styles.products}>
              {promotionsToShow.map((promotion) => (
                <motion.li key={promotion.id} variants={itemVariants}>
                  <PromotionCard
                    promotion={promotion}
                    onAdd={handleAddPromotion}
                  />
                </motion.li>
              ))}
            </ul>
          )}
        </motion.section>
      )}

      {/* =====================================================
          POSTRES (solo si el tipo seleccionado es "dessert")
          ===================================================== */}

      {selectedTypeId === "dessert" && (
        <motion.section
          key="dessert"
          role="tabpanel"
          id={`panel-type-${selectedTypeId}`}
          aria-labelledby={`tab-type-${selectedTypeId}`}
          className={styles.section}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h2>
            {selectedCategory?.name ?? "Postres"}
          </h2>

          {dessertsToShow.length === 0 ? (
            <p>
              No hay productos disponibles en esta
              categoría todavía.
            </p>
          ) : (
            <ul className={styles.products}>
              {dessertsToShow.map((dessert) => (
                <motion.li key={dessert.id} variants={itemVariants}>
                  <DessertCard
                    dessert={dessert}
                    onAdd={handleAddDessert}
                  />
                </motion.li>
              ))}
            </ul>
          )}
        </motion.section>
      )}
      </AnimatePresence>
    </main>
  );
}