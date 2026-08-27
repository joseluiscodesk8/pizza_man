"use client";

import { useCallback } from "react";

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
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      let nextIndex = index;

      if (e.key === "ArrowRight") {
        nextIndex = (index + 1) % menuTypes.length;
      } else if (e.key === "ArrowLeft") {
        nextIndex =
          (index - 1 + menuTypes.length) %
          menuTypes.length;
      } else if (e.key === "Home") {
        nextIndex = 0;
      } else if (e.key === "End") {
        nextIndex = menuTypes.length - 1;
      } else {
        return;
      }

      e.preventDefault();
      onSelect(menuTypes[nextIndex].id);

      const nextTab = e.currentTarget.parentElement?.children[
        nextIndex
      ] as HTMLElement | undefined;
      nextTab?.focus();
    },
    [menuTypes, onSelect]
  );

  if (menuTypes.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Tipos de menú"
      role="tablist"
      className={styles.typeNav}
    >
      {menuTypes.map((menuType, index) => {
        const isSelected =
          menuType.id === selectedTypeId;

        return (
          <button
            key={menuType.id}
            type="button"
            role="tab"
            id={`tab-type-${menuType.id}`}
            aria-selected={isSelected}
            aria-controls={`panel-type-${menuType.id}`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() =>
              onSelect(menuType.id)
            }
            onKeyDown={(e) => handleKeyDown(e, index)}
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
