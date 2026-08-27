import type { Metadata } from "next";

import { PageTransition } from "@/shared";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Pizzería Man — Pide tu pizza favorita a domicilio o recógela en restaurante. Pastas, especialidades, bebidas y postres.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Pizzería Man",
    description:
      "Pide tu pizza favorita a domicilio o recógela en restaurante. Pastas, especialidades, bebidas y postres.",
    url: "https://pizzeria-man.com",
    telephone: "+573053584113",
    priceRange: "$$",
    servesCuisine: ["Pizza", "Pasta", "Italian"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "",
      addressRegion: "",
      addressCountry: "CO",
    },
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <main id="main-content">
        <h1>Patinando Todos Los Marditos Dias</h1>
      </main>
    </PageTransition>
  );
}
