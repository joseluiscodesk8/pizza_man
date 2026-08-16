"use client";

import type { Size } from "@/features/menu";

interface SizeSelectorProps {
  sizes: Size[];
  selectedSizeId: string;
  onChange: (sizeId: string) => void;
}

export function SizeSelector({
  sizes,
  selectedSizeId,
  onChange
}: SizeSelectorProps) {
  return (
    <div>
      <h4>Tamaño</h4>

      <div>
        {sizes.map((size) => (
          <button
            key={size.id}
            type="button"
            onClick={() => onChange(size.id)}
            aria-pressed={selectedSizeId === size.id}
          >
            {size.name}
            {" - "}
            {size.diameterCm} cm
          </button>
        ))}
      </div>
    </div>
  );
}