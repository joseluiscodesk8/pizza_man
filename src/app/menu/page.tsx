import type { Metadata } from "next";

import { PageTransition } from "@/shared";

import { Menu, createMenuService } from "@/features/menu";

export const metadata: Metadata = {
  title: "Menú",
  description:
    "Explora nuestro menú de pizzas, pastas, especialidades, bebidas y postres. Elige tus adiciones y pide a domicilio.",
  alternates: { canonical: "/menu" },
};

export default async function MenuPage() {
  const menuService = createMenuService();

  const menuPageData =
    await menuService.getMenuPageData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Menú de Pizzería Man",
    description:
      "Pizzas, pastas, especialidades, bebidas y postres.",
    hasMenuSection: menuPageData.menuTypes.map((mt) => ({
      "@type": "MenuSection",
      name: mt.name,
    })),
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <Menu {...menuPageData} />
    </PageTransition>
  );
}
