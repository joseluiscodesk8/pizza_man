import type { Metadata } from "next";

import { Header } from "@/shared";

import "../globals.scss";

export const metadata: Metadata = {
  title: "Pizzería",
  description: "Pizzería"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <Header />

        {children}
      </body>
    </html>
  );
}