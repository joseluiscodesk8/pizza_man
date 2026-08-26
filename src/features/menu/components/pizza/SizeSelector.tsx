"use client";

import type { Size } from "@/features/menu";

import styles from "@/styles/index.module.scss";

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
    <fieldset className={styles.sizeSelector}>
      <legend>Tamaño</legend>

      <div>
        {sizes.map((size) => (
          <button
            key={size.id}
            type="button"
            onClick={() =>
              onChange(size.id)
            }
            aria-pressed={
              selectedSizeId ===
              size.id
            }
          >
            {size.name}
            {" - "}
            {size.diameterCm} cm
          </button>
        ))}
      </div>
    </fieldset>
  );
}
