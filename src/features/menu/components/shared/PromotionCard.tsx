"use client";

import type {
  Promotion
} from "@/features/menu";

import styles from "@/styles/index.module.scss";

import { FadeInImage } from "@/shared";

interface PromotionCardProps {
  promotion: Promotion;
  onAdd: (
    promotionId: string
  ) => void;
}

export function PromotionCard({
  promotion,
  onAdd
}: PromotionCardProps) {
  return (
    <article
      className={
        styles.productCard
      }
    >
      {promotion.image && (
        <FadeInImage
          src={promotion.image}
          alt={promotion.name}
          width={300}
          height={200}
        />
      )}

      <h3>
        {promotion.name}
      </h3>

      <p>
        {promotion.description}
      </p>

      <strong>
        $
        {promotion.price.toLocaleString(
          "es-CO"
        )}
      </strong>

      <button
        type="button"
        onClick={() =>
          onAdd(
            promotion.id
          )
        }
      >
        Agregar promoción
      </button>
    </article>
  );
}