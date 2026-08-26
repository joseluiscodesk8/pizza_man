"use client";

import type { Addition } from "@/features/menu";

import styles from "@/styles/index.module.scss";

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
    <fieldset className={styles.additionSelector}>
      <legend>Adiciones</legend>

      <ul>
        {additions.map(
          (addition) => {
            const selected =
              selectedAdditionIds.includes(
                addition.id
              );

            return (
              <li
                key={addition.id}
              >
                <label>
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
              </li>
            );
          }
        )}
      </ul>
    </fieldset>
  );
}
