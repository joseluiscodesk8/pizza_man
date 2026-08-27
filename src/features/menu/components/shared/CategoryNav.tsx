"use client";

import { useCallback } from "react";

import styles from "@/styles/index.module.scss";

import type { Category } from "@/features/menu";

interface CategoryNavProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelect: (categoryId: string) => void;
}

export function CategoryNav({
  categories,
  selectedCategoryId,
  onSelect
}: CategoryNavProps) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      let nextIndex = index;

      if (e.key === "ArrowRight") {
        nextIndex = (index + 1) % categories.length;
      } else if (e.key === "ArrowLeft") {
        nextIndex =
          (index - 1 + categories.length) %
          categories.length;
      } else if (e.key === "Home") {
        nextIndex = 0;
      } else if (e.key === "End") {
        nextIndex = categories.length - 1;
      } else {
        return;
      }

      e.preventDefault();
      onSelect(categories[nextIndex].id);

      const nextTab = e.currentTarget.parentElement?.children[
        nextIndex
      ] as HTMLElement | undefined;
      nextTab?.focus();
    },
    [categories, onSelect]
  );

  if (categories.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Categorías"
      role="tablist"
      className={styles.categoryNav}
    >
      {categories.map((category, index) => {
        const isSelected =
          category.id === selectedCategoryId;

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            id={`tab-cat-${category.id}`}
            aria-selected={isSelected}
            aria-controls={`panel-cat-${category.id}`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() =>
              onSelect(category.id)
            }
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={
              isSelected
                ? `${styles.categoryTab} ${styles.categoryTabActive}`
                : styles.categoryTab
            }
          >
            {category.name}
          </button>
        );
      })}
    </nav>
  );
}
