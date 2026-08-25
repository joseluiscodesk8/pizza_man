"use client";

import { useMemo, useState } from "react";

import type {
  Addition,
  PizzaDetails
} from "@/features/menu";

import { SizeSelector } from "../pizza/SizeSelector";
import { ProductCard } from "../shared/ProductCard";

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

  const handleAdd = (
    additionIds: string[]
  ) => {
    if (!selectedSizeId) {
      return;
    }

    onAdd({
      pizzaId: pizza.id,
      sizeId: selectedSizeId,
      additionIds,
      quantity: 1
    });
  };

  return (
    <ProductCard
      imageUrl={pizza.image}
      name={pizza.name}
      description={pizza.description}
      ingredients={pizza.ingredients}
      variantSelector={
        <SizeSelector
          sizes={pizza.sizes}
          selectedSizeId={
            selectedSizeId
          }
          onChange={
            setSelectedSizeId
          }
        />
      }
      unitPrice={selectedPrice}
      additions={additions}
      addedLabel="✓ Pizza agregada al carrito"
      onAdd={handleAdd}
    />
  );
}
