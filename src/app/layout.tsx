import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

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
    <html
      lang="es"
      className={montserrat.variable}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
