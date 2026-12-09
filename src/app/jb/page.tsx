"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import BrandLogo from "@/components/layout/BrandLogo";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_POINTS = [
  {
    num: "01",
    title: "Identidad arquitectónica",
    text: "JB Estudio Arquitectónico nace para unir diseño de autor, estrategia espacial y ejecución impecable en proyectos que comunican carácter.",
  },
  {
    num: "02",
    title: "Proceso integral",
    text: "Acompañamos cada obra desde la idea y planimetría 2D hasta el modelado 3D, renderizado fotorrealista, remodelación y construcción.",
  },
  {
    num: "03",
    title: "Marcas ganadoras",
    text: "Diseñamos entornos residenciales, comerciales y corporativos pensados para elevar la experiencia de quienes los habitan y consolidar marcas.",
  },
];

const BRAND_VALUES = [
  { num: "01", title: "Identidad" },
  { num: "02", title: "Precisión" },
  { num: "03", title: "Trascendencia" },
];

export default function JBPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Hero continuous kinetic geometry + entrance
      gsap.to(".jb-starburst", {
        rotate: 360,
        duration: 48,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".jb-hero-arch", {
        y: -14,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.from(".jb-hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 1,
        stagger: 0.14,
        ease: "power3.out",
      });

      gsap.from(".jb-bp-line", {
        strokeDashoffset: 900,
        duration: 2.2,
        stagger: 0.2,
        ease: "power2.out",
      });

      // Scroll parallax on hero arch & watermark
      gsap.to(".jb-hero-watermark", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ".jb-editorial-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Acerca de JB timeline points reveal
      gsap.from(".jb-about-item", {
        x: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".jb-about-section",
          start: "top 75%",
          once: true,
        },
      });

      // Fundador reveal
      gsap.from(".jb-founder-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".jb-founder-section",
          start: "top 75%",
          once: true,
        },
      });

      // 3 Valores circles reveal
      gsap.from(".jb-val-circle", {
        scale: 0.86,
        opacity: 0,
        duration: 0.85,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".jb-values-section",
          start: "top 78%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <SiteHeader active="jb" />

      <main>
        {/* 1. Hero especial casi 100% animación atractiva */}
        <section className="jb-editorial-hero">
          <div className="jb-hero-particles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="jb-hero-watermark" aria-hidden="true">
            JB
          </div>

          {/* Trazos arquitectónicos animados */}
          <svg
            className="jb-hero-blueprint"
            viewBox="0 0 1440 800"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              className="jb-bp-line"
              d="M -40 640 L 520 120 L 1060 640 L 1480 220"
              fill="none"
              stroke="rgba(255,197,47,0.16)"
              strokeWidth="1.2"
              strokeDasharray="900"
            />
            <path
              className="jb-bp-line"
              d="M 180 760 C 420 520, 960 520, 1280 140"
              fill="none"
              stroke="rgba(255,90,18,0.2)"
              strokeWidth="1.2"
              strokeDasharray="900"
            />
          </svg>

          <div className="jb-hero-stage">
            <div className="jb-hero-visual jb-hero-stagger">
              <svg className="jb-starburst" viewBox="0 0 240 240" aria-hidden="true">
                {Array.from({ length: 18 }, (_, i) => (
                  <line
                    key={i}
                    x1="120"
                    y1="8"
                    x2="120"
                    y2="232"
                    stroke="rgba(255,197,47,0.22)"
                    strokeWidth="1"
                    transform={`rotate(${i * 10} 120 120)`}
                  />
                ))}
              </svg>

              <div className="jb-hero-arch">
                <img src="/imagenesProyectos/DuquePortada.jpg" alt="JB Estudio Arquitectónico" />
              </div>

              <span className="jb-hero-ribbon" aria-hidden="true" />
              <span className="jb-hero-seal" aria-hidden="true">
                <BrandLogo />
              </span>
            </div>

            <div className="jb-hero-copy">
              <p className="jb-hero-kicker jb-hero-stagger">Arquitectura · Barranquilla</p>
              <h1 className="jb-hero-stagger">
                JB Estudio
                <br />
                <em>Arquitectónico</em>
              </h1>
              <p className="jb-hero-lead jb-hero-stagger">
                Donde la precisión constructiva se convierte en identidad espacial para marcas
                ganadoras.
              </p>
              <a className="jb-hero-scroll jb-hero-stagger" href="#acerca-de-jb">
                Explorar historia <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        {/* 2. Acerca de JB (espina oscura vertical + línea cronológica numerada) */}
        <section className="jb-about-section" id="acerca-de-jb">
          <div className="jb-about-spine" aria-hidden="true">
            <span>ACERCA DE JB</span>
          </div>

          <div className="jb-about-body">
            <div className="jb-about-head">
              <h2>Acerca de JB</h2>
              <p>
                Un taller de arquitectura orientado a crear espacios funcionales, estéticos y con
                visión de marca.
              </p>
            </div>

            <div className="jb-about-list">
              {ABOUT_POINTS.map((item) => (
                <article key={item.num} className="jb-about-item">
                  <div className="jb-about-num">{item.num}</div>
                  <div className="jb-about-copy">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Fundador (quién es, cómo y por qué creó JB) */}
        <section className="jb-founder-section" id="fundador">
          <div className="jb-founder-wrap">
            <div className="jb-founder-media jb-founder-reveal">
              <div className="jb-founder-arch">
                <img
                  src="/imagenesProyectos/Presentacion.jpeg"
                  alt="Jorge Benítez Sierra, fundador de JB Estudio Arquitectónico"
                />
              </div>
              <div className="jb-founder-pill">Arq. Fundador</div>
            </div>

            <div className="jb-founder-copy">
              <p className="jb-kicker jb-founder-reveal">Fundador</p>
              <h2 className="jb-founder-reveal">
                Jorge <em>Benítez Sierra</em>
              </h2>
              <p className="jb-founder-reveal">
                Arquitecto profesional apasionado por el diseño estructural, la estética
                contemporánea y el impacto real que un espacio bien pensado genera en las personas y
                en los negocios.
              </p>
              <p className="jb-founder-reveal">
                Creó JB Estudio Arquitectónico al notar que muchas empresas y proyectos merecían
                mucho más que planos convencionales: necesitaban un estudio capaz de escuchar su
                visión, traducir su identidad en arquitectura sólida y acompañar cada obra hasta el
                último detalle.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Valores de la marca (3 valores en círculos limpios sin exceso de texto) */}
        <section className="jb-values-section" id="valores">
          <div className="jb-values-wrap">
            <h2>Valores de la marca</h2>

            <div className="jb-values-row">
              {BRAND_VALUES.map((val) => (
                <div key={val.num} className="jb-val-circle">
                  <span className="jb-val-circle__num">{val.num}</span>
                  <h3>{val.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </div>
  );
}
