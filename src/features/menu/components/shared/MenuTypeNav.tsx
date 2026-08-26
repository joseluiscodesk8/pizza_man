"use client";

import styles from "@/styles/index.module.scss";

import type { MenuType } from "@/features/menu";

interface MenuTypeNavProps {
  menuTypes: MenuType[];
  selectedTypeId: string;
  onSelect: (typeId: string) => void;
}

export function MenuTypeNav({
  menuTypes,
  selectedTypeId,
  onSelect
}: MenuTypeNavProps) {
  if (menuTypes.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Tipos de menú"
      role="tablist"
      className={styles.typeNav}
    >
      {menuTypes.map((menuType) => {
        const isSelected =
          menuType.id === selectedTypeId;

        return (
          <button
            key={menuType.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() =>
              onSelect(menuType.id)
            }
            className={
              isSelected
                ? `${styles.typeTab} ${styles.typeTabActive}`
                : styles.typeTab
            }
          >
            {menuType.name}
          </button>
        );
      })}
    </nav>
  );
}