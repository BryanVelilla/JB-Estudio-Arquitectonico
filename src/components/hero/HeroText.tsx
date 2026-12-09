"use client";

import { useEffect, useRef } from "react";

export default function HeroText() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const items = el.querySelectorAll("[data-reveal]");
    items.forEach((item, i) => {
      const htmlItem = item as HTMLElement;
      htmlItem.style.opacity = "0";
      htmlItem.style.transform = "translateY(40px)";
      htmlItem.style.transition = `opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${2.5 + i * 0.15}s, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${2.5 + i * 0.15}s`;

      setTimeout(() => {
        htmlItem.style.opacity = "1";
        htmlItem.style.transform = "translateY(0)";
      }, 100);
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-10 flex flex-col items-start max-w-4xl"
    >
      {/* Eyebrow */}
      <div data-reveal className="flex items-center gap-4 mb-8">
        <span className="h-px w-12 bg-crimson" />
        <p className="font-grandeur text-[11px] uppercase tracking-[0.45em] text-crimson">
          Estudio de Arquitectura Premium
        </p>
      </div>

      {/* Main headline */}
      <div className="overflow-hidden mb-2">
        <h1
          data-reveal
          className="font-beli font-light text-bone leading-[0.92] block"
          style={{ fontSize: "clamp(4rem, 9vw, 9rem)" }}
        >
          Espacios
        </h1>
      </div>
      <div className="overflow-hidden mb-2">
        <h1
          data-reveal
          className="font-beli font-light italic text-bone/90 leading-[0.92] block"
          style={{ fontSize: "clamp(4rem, 9vw, 9rem)" }}
        >
          que perduran
        </h1>
      </div>
      <div className="overflow-hidden mb-10">
        <h1
          data-reveal
          className="font-beli font-light text-bone/50 leading-[0.92] block"
          style={{ fontSize: "clamp(4rem, 9vw, 9rem)" }}
        >
          en el tiempo.
        </h1>
      </div>

      {/* Descriptor */}
      <p
        data-reveal
        className="font-grandeur font-light text-slate leading-relaxed max-w-lg mb-10"
        style={{ fontSize: "clamp(0.85rem, 1.1vw, 1rem)" }}
      >
        Arquitectura de alta gama que transforma ambiciones en espacios
        extraordinarios. Diseño atemporal, técnica impecable, experiencia
        humana excepcional.
      </p>

      {/* CTAs */}
      <div data-reveal className="flex items-center gap-6 flex-wrap">
        <a
          href="#contact"
          className="font-grandeur text-[11px] uppercase tracking-[0.35em] text-obsidian bg-bone px-10 py-4 hover:bg-bone/90 transition-colors duration-300 relative overflow-hidden group"
          data-hover
        >
          <span className="relative z-10">Iniciar Proyecto</span>
          <span className="absolute inset-0 bg-crimson translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          <span className="absolute inset-0 flex items-center justify-center font-grandeur text-[11px] uppercase tracking-[0.35em] text-bone translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-20">
            Iniciar Proyecto
          </span>
        </a>

        <a
          href="#showcase"
          className="font-grandeur text-[11px] uppercase tracking-[0.35em] text-slate hover:text-bone flex items-center gap-3 transition-colors duration-300 group"
          data-hover
        >
          Ver Proyectos
          <span className="w-8 h-px bg-current transition-all duration-300 group-hover:w-14" />
        </a>
      </div>
    </div>
  );
}