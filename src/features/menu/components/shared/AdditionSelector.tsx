"use client";

import type { Addition } from "@/features/menu";

import styles from "../../../../styles/index.module.scss";

interface AdditionSelectorProps {
  additions: Addition[];
  selectedAdditionIds: string[];
  onChange: (
    additionId: string
  ) => void;
}

export function AdditionSelector({
  additions,
  selectedAdditionIds,
  onChange
}: AdditionSelectorProps) {
  return (
    <div className={styles.additionSelector}>
      <h4>Adiciones</h4>

      <div>
        {additions.map(
          (addition) => {
            const selected =
              selectedAdditionIds.includes(
                addition.id
              );

            return (
              <label
                key={addition.id}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() =>
                    onChange(
                      addition.id
                    )
                  }
                />

                {addition.name}

                {" +$"}

                {addition.price.toLocaleString(
                  "es-CO"
                )}
              </label>
            );
          }
        )}
      </div>
    </div>
  );
}