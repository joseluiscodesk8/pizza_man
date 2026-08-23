"use client";

import type { PastaType } from "@/features/menu";

interface PastaTypeSelectorProps {
  pastaTypes: PastaType[];
  selectedPastaTypeId: string;
  onChange: (pastaTypeId: string) => void;
}

export function PastaTypeSelector({
  pastaTypes,
  selectedPastaTypeId,
  onChange
}: PastaTypeSelectorProps) {
  if (pastaTypes.length === 0) {
    return null;
  }

  return (
    <label>
      Tipo de pasta:{" "}
      <select
        value={selectedPastaTypeId}
        onChange={(event) =>
          onChange(event.target.value)
        }
      >
        {pastaTypes.map((pastaType) => (
          <option
            key={pastaType.id}
            value={pastaType.id}
          >
            {pastaType.name}
          </option>
        ))}
      </select>
    </label>
  );
}