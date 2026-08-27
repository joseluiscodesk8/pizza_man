"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import { AnimatePresence, motion } from "motion/react";

import type {
  Addition,
  Ingredient
} from "@/features/menu";

import styles from "@/styles/index.module.scss";

import { FadeInImage } from "@/shared";

import { AdditionSelector } from "./AdditionSelector";
import { IngredientSelector } from "./IngredientSelector";

const ADDED_FEEDBACK_MS = 2000;

interface ProductCardProps {
  imageUrl?: string;
  name: string;
  description?: string;
  ingredients?: Ingredient[];

  // Selector específico del producto (tamaño para pizza,
  // tipo de pasta para pasta)
  variantSelector?: ReactNode;

  // Precio de la variante seleccionada, sin adiciones
  unitPrice: number;

  additions: Addition[];

  addedLabel: string;

  // Se llama con los ids de las adiciones seleccionadas
  onAdd: (additionIds: string[]) => void;
}

export function ProductCard({
  imageUrl,
  name,
  description,
  ingredients,
  variantSelector,
  unitPrice,
  additions,
  addedLabel,
  onAdd
}: ProductCardProps) {
  const [
    selectedAdditionIds,
    setSelectedAdditionIds
  ] = useState<string[]>([]);

  const [added, setAdded] =
    useState(false);

  const [isAdditionsOpen, setIsAdditionsOpen] =
    useState(false);

  const addedTimerRef =
    useRef<number | undefined>(
      undefined
    );

  // Limpia el timer si el card se desmonta
  useEffect(() => {
    return () => {
      window.clearTimeout(
        addedTimerRef.current
      );
    };
  }, []);

  const additionsPrice = useMemo(() => {
    return selectedAdditionIds.reduce(
      (total, additionId) => {
        const addition =
          additions.find(
            (item) =>
              item.id === additionId
          );

        return (
          total +
          (addition?.price ?? 0)
        );
      },
      0
    );
  }, [
    additions,
    selectedAdditionIds
  ]);

  const totalPrice =
    unitPrice + additionsPrice;

  const handleAdditionChange = (
    additionId: string
  ) => {
    setSelectedAdditionIds(
      (current) => {
        if (
          current.includes(additionId)
        ) {
          return current.filter(
            (id) =>
              id !== additionId
          );
        }

        return [
          ...current,
          additionId
        ];
      }
    );
  };

  const handleAdd = () => {
    onAdd(selectedAdditionIds);

    setAdded(true);

    // Reinicia el timer anterior para que
    // los clics rápidos no lo acorten
    window.clearTimeout(
      addedTimerRef.current
    );

    addedTimerRef.current =
      window.setTimeout(() => {
        setAdded(false);
      }, ADDED_FEEDBACK_MS);
  };

  return (
    <article className={styles.productCard}>
      {imageUrl && (
        <FadeInImage
          src={imageUrl}
          alt={name}
          width={300}
          height={200}
        />
      )}

      <h3>{name}</h3>

      {description && (
        <p>{description}</p>
      )}

      {ingredients && ingredients.length > 0 && (
        <IngredientSelector
          ingredients={ingredients}
        />
      )}

      {variantSelector}

      <button
        type="button"
        className={
          isAdditionsOpen
            ? `${styles.productToggleButton} ${styles.productToggleButtonExpanded}`
            : styles.productToggleButton
        }
        aria-expanded={isAdditionsOpen}
        aria-controls={`additions-${name}`}
        aria-label={
          isAdditionsOpen
            ? "Ocultar adiciones"
            : "Mostrar adiciones"
        }
        onClick={() =>
          setIsAdditionsOpen((prev) => !prev)
        }
      >
        Adiciones

        <motion.span
          aria-hidden="true"
          animate={{ rotate: isAdditionsOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ display: "inline-block" }}
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isAdditionsOpen && (
          <motion.div
            id={`additions-${name}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <AdditionSelector
              additions={additions}
              selectedAdditionIds={
                selectedAdditionIds
              }
              onChange={
                handleAdditionChange
              }
            />
          </motion.div>
        )}
      </AnimatePresence>

      <strong>
        $
        {totalPrice.toLocaleString(
          "es-CO"
        )}
      </strong>

      <button
        type="button"
        onClick={handleAdd}
      >
        Agregar al pedido
      </button>

      {added && (
        <p>{addedLabel}</p>
      )}
    </article>
  );
}
