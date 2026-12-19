"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";

type SiteHeaderProps = {
  active?: "home" | "jb" | "proyectos" | "marcas";
};

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola, estoy interesado/a en los servicios de JB Estudio Arquitectónico. Quisiera conversar sobre un proyecto."
);
const WHATSAPP_URL = `https://wa.me/573005793962?text=${WHATSAPP_MESSAGE}`;

export default function SiteHeader({ active = "home" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "site-header",
        scrolled ? "is-scrolled" : "",
        menuOpen ? "is-menu-open" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
        <Link
          href="/proyectos"
          className={active === "proyectos" ? "is-current" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Proyectos
        </Link>
        <Link
          href="/disenos-de-marca"
          className={active === "marcas" ? "is-current" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Diseños de Marca
        </Link>
        <Link
          href="/jb"
          className={active === "jb" ? "is-current" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          JB
        </Link>
        <Link href="/#servicios" onClick={() => setMenuOpen(false)}>
          Servicios
        </Link>
        <a
          className="nav-contact nav-contact--mobile"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          Hablemos <span>↗</span>
        </a>
      </nav>

      <Link className="brand" href="/" aria-label="JDB Estudio Arquitectónico, inicio">
        <BrandLogo />
      </Link>

      <div className="nav-actions">
        <a
          className="nav-contact"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Hablemos <span>↗</span>
        </a>
      </div>

      <button
        type="button"
        className={menuOpen ? "menu-toggle is-open" : "menu-toggle"}
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
