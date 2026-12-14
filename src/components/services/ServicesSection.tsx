"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ServiceItem = {
  num: string;
  title: string;
  desc: string;
  tilt: number;
  offsetY: number;
};

const SERVICES: ServiceItem[] = [
  {
    num: "01",
    title: "Diseño arquitectónico y estructural",
    desc: "Concepción espacial, funcional y técnica pensada para la identidad y solidez de cada obra.",
    tilt: -3.2,
    offsetY: 0,
  },
  {
    num: "02",
    title: "Planimetría 2D",
    desc: "Planos técnicos detallados de plantas, cortes, fachadas y detalles constructivos precisos.",
    tilt: 2.8,
    offsetY: 56,
  },
  {
    num: "03",
    title: "Modelado 3D",
    desc: "Volumetría digital exacta para validar proporciones, recorridos, luz y materialidad.",
    tilt: -2.5,
    offsetY: 12,
  },
  {
    num: "04",
    title: "Renderizados",
    desc: "Visualizaciones fotorrealistas que comunican atmósfera, iluminación y acabados antes de construir.",
    tilt: 3.4,
    offsetY: 64,
  },
  {
    num: "05",
    title: "Construcción",
    desc: "Ejecución integral de obra con control de calidad, cronograma y rigor en cada detalle.",
    tilt: -3,
    offsetY: 8,
  },
  {
    num: "06",
    title: "Remodelaciones",
    desc: "Transformación y actualización de espacios existentes para potenciar su valor y funcionalidad.",
    tilt: 2.6,
    offsetY: 58,
  },
  {
    num: "07",
    title: "Levantamientos arquitectónicos",
    desc: "Medición y documentación fiel del estado actual de inmuebles para proyectos o trámites.",
    tilt: -2.8,
    offsetY: 14,
  },
  {
    num: "08",
    title: "Preparaciones locativas",
    desc: "Adecuación técnica de locales y espacios comerciales listos para operar con tu marca.",
    tilt: 3.1,
    offsetY: 54,
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const view = viewRef.current;
    const track = trackRef.current;
    if (!section || !view || !track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px) and (hover: hover)", () => {
      const dist = () => Math.max(0, track.scrollWidth - view.clientWidth);
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          start: "top top",
          end: () => `+=${dist() + window.innerHeight * 0.35}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { x: 0 });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="services-section" id="servicios" ref={sectionRef}>
      <div className="svc-header">
        <h2>Nuestros Servicios</h2>
        <p>
          Tenemos todas las soluciones para las necesidades de tus proyectos, acompañándote desde
          la idea inicial hasta su ejecución final.
        </p>
        <span className="svc-touch-hint" aria-hidden="true">
          Desliza para explorar →
        </span>
      </div>

      <div className="svc-viewport" ref={viewRef}>
        <div className="svc-track" ref={trackRef}>
          <svg
            className="svc-connectors"
            viewBox="0 0 2400 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 40 70 C 200 70, 220 135, 360 135 C 500 135, 520 75, 660 75 C 800 75, 820 140, 960 140 C 1100 140, 1120 72, 1260 72 C 1400 72, 1420 138, 1560 138 C 1700 138, 1720 78, 1860 78 C 2000 78, 2020 134, 2180 134"
              fill="none"
              stroke="rgba(21,21,20,0.22)"
              strokeWidth="2"
              strokeDasharray="6 7"
            />
          </svg>

          <div className="svc-cards">
            {SERVICES.map((service) => (
              <article
                key={service.num}
                className="svc-tag"
                style={
                  {
                    "--svc-tilt": `${service.tilt}deg`,
                    "--svc-y": `${service.offsetY}px`,
                  } as React.CSSProperties
                }
              >
                <span className="svc-tag__hole" aria-hidden="true" />
                <div className="svc-tag__inner">
                  <span className="svc-tag__num">{service.num}</span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
