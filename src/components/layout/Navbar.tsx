"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "./Container";
import Button from "../ui/Button";

const NAV_LINKS = [
  { label: "Inicio", href: "/#hero" },
  { label: "Filosofia", href: "/#philosophy" },
  { label: "Proyectos", href: "/#showcase" },
  { label: "Proceso", href: "/#process" },
  { label: "Contacto", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "py-4 bg-[rgba(255,248,236,0.82)] backdrop-blur-2xl border-b border-[var(--color-border)]"
            : "py-7 bg-gradient-to-b from-[rgba(242,233,218,0.76)] to-transparent"
        }`}
      >
        <Container className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 group" aria-label="Projects inicio">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-[var(--color-border-strong)] bg-white/[0.03] md:h-16 md:w-16">
              <img src="/logo.png" alt="" className="h-10 w-10 object-contain md:h-12 md:w-12" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-title text-[1.25rem] uppercase text-[var(--color-text-main)] transition-colors duration-300 group-hover:text-[var(--color-accent)] md:text-[1.45rem]">
                Projects
              </span>
              <span className="font-label mt-1.5 text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] md:text-[11px]">
                Architecture Studio
              </span>
            </span>
          </Link>

          <ul className="hidden lg:flex items-center rounded-full border border-[var(--color-border)] bg-white/[0.035] px-2.5 py-2.5 backdrop-blur-xl">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-label block rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-secondary)] transition-all duration-300 hover:bg-white/[0.06] hover:text-[var(--color-text-main)] xl:px-6"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6">
            <div className="hidden lg:block">
              <Button href="/#contact" variant="outline" radius="pill">
                Consulta privada
              </Button>
            </div>

            <button
              className="lg:hidden flex h-12 w-12 flex-col items-center justify-center gap-[6px] rounded-full border border-[var(--color-border)] bg-white/[0.04] cursor-pointer z-[101]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menu"
            >
              <span className={`block h-[1px] w-5 bg-[var(--color-text-main)] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block h-[1px] w-3 bg-[var(--color-text-main)] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-[1px] w-5 bg-[var(--color-text-main)] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </Container>
      </nav>

      <div
        className={`fixed inset-0 z-[99] bg-[var(--color-background)] architectural-grid flex flex-col items-center justify-center transition-all duration-700 lg:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <li
              key={link.href}
              style={{
                transitionDelay: menuOpen ? `${i * 100}ms` : "0ms",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
            >
              <a
                href={link.href}
                className="font-title text-4xl text-[var(--color-text-main)] hover:text-[var(--color-accent)] transition-colors duration-300"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="mt-12"
          style={{
            opacity: menuOpen ? 1 : 0,
            transition: "opacity 0.8s ease 400ms",
          }}
          onClick={() => setMenuOpen(false)}
        >
          <Button href="/#contact" variant="primary" radius="pill">
            Consulta privada
          </Button>
        </div>
      </div>
    </>
  );
}
