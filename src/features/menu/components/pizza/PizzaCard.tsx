"use client";

import { useMemo, useState } from "react";

import type {
  Addition,
  PizzaDetails
} from "@/features/menu";

import styles from "../../../../styles/index.module.scss";

import { AdditionSelector } from "../shared/AdditionSelector";
import { IngredientSelector } from "../shared/IngredientSelector";
import { SizeSelector } from "../pizza/SizeSelector";

interface PizzaCardProps {
  pizza: PizzaDetails;
  additions: Addition[];

  onAdd: (item: {
    pizzaId: string;
    sizeId: string;
    additionIds: string[];
    quantity: number;
  }) => void;
}

export function PizzaCard({
  pizza,
  additions,
  onAdd
}: PizzaCardProps) {
  const defaultSizeId =
    pizza.prices[0]?.sizeId ?? "";

  const [
    selectedSizeId,
    setSelectedSizeId
  ] = useState(defaultSizeId);

  const [
    selectedAdditionIds,
    setSelectedAdditionIds
  ] = useState<string[]>([]);

  const [added, setAdded] =
    useState(false);

  const selectedPrice = useMemo(() => {
    return (
      pizza.prices.find(
        (price) =>
          price.sizeId === selectedSizeId
      )?.price ?? 0
    );
  }, [
    pizza.prices,
    selectedSizeId
  ]);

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
    selectedPrice + additionsPrice;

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
    if (!selectedSizeId) {
      return;
    }

    onAdd({
      pizzaId: pizza.id,
      sizeId: selectedSizeId,
      additionIds:
        selectedAdditionIds,
      quantity: 1
    });

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <article className={styles.pizzaCard}>
      {pizza.image && (
        <img
          src={pizza.image}
          alt={pizza.name}
          width={300}
          height={200}
        />
      )}

      <h3>{pizza.name}</h3>

      <p>{pizza.description}</p>

      <IngredientSelector
        ingredients={
          pizza.ingredients
        }
      />

      <SizeSelector
        sizes={pizza.sizes}
        selectedSizeId={
          selectedSizeId
        }
        onChange={
          setSelectedSizeId
        }
      />

      <AdditionSelector
        additions={additions}
        selectedAdditionIds={
          selectedAdditionIds
        }
        onChange={
          handleAdditionChange
        }
      />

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
        <p>
          ✓ Pizza agregada al carrito
        </p>
      )}
    </article>
  );
}