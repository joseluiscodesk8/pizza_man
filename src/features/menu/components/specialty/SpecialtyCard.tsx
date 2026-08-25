"use client";

import type {
  Addition,
  Specialty
} from "@/features/menu";

import { ProductCard } from "../shared/ProductCard";

interface SpecialtyCardProps {
  specialty: Specialty;
  extras: Addition[];

  onAdd: (item: {
    specialtyId: string;
    additionIds: string[];
    quantity: number;
  }) => void;
}

export function SpecialtyCard({
  specialty,
  extras,
  onAdd
}: SpecialtyCardProps) {
  const handleAdd = (
    additionIds: string[]
  ) => {
    onAdd({
      specialtyId: specialty.id,
      additionIds,
      quantity: 1
    });
  };

  return (
    <ProductCard
      imageUrl={specialty.image}
      name={specialty.name}
      description={specialty.description}
      unitPrice={specialty.price}
      additions={extras}
      addedLabel="✓ Especial agregado al carrito"
      onAdd={handleAdd}
    />
  );
}
