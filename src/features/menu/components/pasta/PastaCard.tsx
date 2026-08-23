"use client";

import { useMemo, useState } from "react";

import type {
  Addition,
  PastaDetails
} from "@/features/menu";

import styles from "../../../../styles/index.module.scss";

import { AdditionSelector } from "../shared/AdditionSelector";
import { IngredientSelector } from "../shared/IngredientSelector";
import { PastaTypeSelector } from "./PastaTypeSelector";

interface PastaCardProps {
  pasta: PastaDetails;
  additions: Addition[];

  onAdd: (item: {
    pastaId: string;
    pastaTypeId: string;
    additionIds: string[];
    quantity: number;
  }) => void;
}

export function PastaCard({
  pasta,
  additions,
  onAdd
}: PastaCardProps) {
  const defaultPastaTypeId =
    pasta.pastaTypes[0]?.id ?? "";

  const [
    selectedPastaTypeId,
    setSelectedPastaTypeId
  ] = useState(defaultPastaTypeId);

  const [
    selectedAdditionIds,
    setSelectedAdditionIds
  ] = useState<string[]>([]);

  const [added, setAdded] =
    useState(false);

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
    pasta.price + additionsPrice;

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
    if (!selectedPastaTypeId) {
      return;
    }

    onAdd({
      pastaId: pasta.id,
      pastaTypeId: selectedPastaTypeId,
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
      {pasta.image && (
        <img
          src={pasta.image}
          alt={pasta.name}
          width={300}
          height={200}
        />
      )}

      <h3>{pasta.name}</h3>

      <p>{pasta.description}</p>

      <IngredientSelector
        ingredients={
          pasta.ingredients
        }
      />

      <PastaTypeSelector
        pastaTypes={pasta.pastaTypes}
        selectedPastaTypeId={
          selectedPastaTypeId
        }
        onChange={
          setSelectedPastaTypeId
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
          ✓ Pasta agregada al carrito
        </p>
      )}
    </article>
  );
}