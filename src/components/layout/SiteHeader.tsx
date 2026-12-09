"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";

type SiteHeaderProps = {
  active?: "home" | "jb" | "proyectos";
};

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
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
        <Link
          href="/proyectos"
          className={active === "proyectos" ? "is-current" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Proyectos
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
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
          }}
        >
          Contacto
        </a>
        <a
          className="nav-contact nav-contact--mobile"
          href="#contacto"
          onClick={() => setMenuOpen(false)}
        >
          Hablemos <span>↗</span>
        </a>
      </nav>

      <Link className="brand" href="/" aria-label="JDB Estudio Arquitectónico, inicio">
        <BrandLogo />
      </Link>

      <div className="nav-actions">
        <a className="nav-contact" href="#contacto">
          Hablemos <span>↗</span>
        </a>
      </div>

      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
