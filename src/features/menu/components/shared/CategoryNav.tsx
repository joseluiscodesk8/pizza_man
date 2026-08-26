"use client";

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
  if (categories.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Categorías"
      role="tablist"
      className={styles.categoryNav}
    >
      {categories.map((category) => {
        const isSelected =
          category.id === selectedCategoryId;

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() =>
              onSelect(category.id)
            }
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