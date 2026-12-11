import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "JB Estudio Arquitectónico — Arquitectura con identidad",
  description:
    "Arquitectura con intención. Proyectos residenciales y espacios diseñados con identidad por JB Estudio Arquitectónico.",
  keywords: [
    "arquitectura de lujo",
    "estudio de arquitectura",
    "diseño arquitectónico",
    "arquitectura sostenible",
    "proyectos residenciales",
    "arquitectura corporativa",
  ],
  openGraph: {
    title: "JB Estudio Arquitectónico",
    description: "Espacios que cuentan historias.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
