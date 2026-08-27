import type { Metadata } from "next";

import { Header } from "@/shared";

import "./globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL("https://pizza-man-sk8.vercel.app"),
  title: {
    default: "Pizzería Man | Pizza a domicilio",
    template: "%s | Pizzería Man",
  },
  description:
    "Pide tu pizza favorita a domicilio o recógela en nuestro restaurante. Pastas, especialidades, bebidas y postres con los mejores ingredientes.",
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Pizzería Man",
    title: "Pizzería Man | Pizza a domicilio",
    description:
      "Pide tu pizza favorita a domicilio o recógela en nuestro restaurante.",
    images: [
      {
        url: "/sk8.png",
        width: 1200,
        height: 630,
        alt: "Pizzería Man",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pizzería Man | Pizza a domicilio",
    description:
      "Pide tu pizza favorita a domicilio o recógela en nuestro restaurante.",
    images: ["/sk8.png"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>

        <Header />

        {children}
      </body>
    </html>
  );
}