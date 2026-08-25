"use client";

import { useState } from "react";

import type {
  Addition,
  PastaDetails
} from "@/features/menu";

import { PastaTypeSelector } from "./PastaTypeSelector";
import { ProductCard } from "../shared/ProductCard";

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

  const handleAdd = (
    additionIds: string[]
  ) => {
    if (!selectedPastaTypeId) {
      return;
    }

    onAdd({
      pastaId: pasta.id,
      pastaTypeId: selectedPastaTypeId,
      additionIds,
      quantity: 1
    });
  };

  return (
    <ProductCard
      imageUrl={pasta.image}
      name={pasta.name}
      description={pasta.description}
      ingredients={pasta.ingredients}
      variantSelector={
        <PastaTypeSelector
          pastaTypes={pasta.pastaTypes}
          selectedPastaTypeId={
            selectedPastaTypeId
          }
          onChange={
            setSelectedPastaTypeId
          }
        />
      }
      unitPrice={pasta.price}
      additions={additions}
      addedLabel="✓ Pasta agregada al carrito"
      onAdd={handleAdd}
    />
  );
}
