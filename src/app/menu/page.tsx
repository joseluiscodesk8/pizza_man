import type { Metadata } from "next";

import type { CSSProperties } from "react";

import dynamic from "next/dynamic";

import { PageTransition } from "@/shared";

import { createMenuService } from "@/features/menu";

export const metadata: Metadata = {
  title: "Menú",
  description:
    "Explora nuestro menú de pizzas, pastas, especialidades, bebidas y postres. Elige tus adiciones y pide a domicilio.",
  alternates: { canonical: "/menu" },
};

const loadingStyle: CSSProperties = {
  textAlign: "center",
  padding: "2rem 1rem",
  color: "#7a6b5d",
};

const Menu = dynamic(
  () =>
    import("@/features/menu/components/Menu").then(
      (mod) => mod.Menu
    ),
  {
    loading: () => (
      <p style={loadingStyle}>Cargando menú…</p>
    ),
  }
);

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
