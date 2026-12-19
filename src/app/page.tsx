"use client";

import { useEffect, useRef, useState } from "react";
import HelixHero from "@/components/hero/HelixHero";
import BrandLogo from "@/components/layout/BrandLogo";
import SiteHeader from "@/components/layout/SiteHeader";
import ArcProjectsCarousel from "@/components/showcase/ArcProjectsCarousel";
import BrandDesignsSection from "@/components/showcase/BrandDesignsSection";
import ServicesSection from "@/components/services/ServicesSection";
import TalkCtaSection from "@/components/contact/TalkCtaSection";
import SiteFooter from "@/components/layout/SiteFooter";
import type { ProjectCatalogEntry } from "@/lib/projectCatalog";

const initialHeroProjects = [
  { image: "/ImagenesProyectos/BunkerPortada.jpg", name: "Bunker", type: "Proyecto arquitectónico" },
  { image: "/ImagenesProyectos/CrazyPortada.jpg", name: "Crazy", type: "Proyecto arquitectónico" },
  { image: "/ImagenesProyectos/DuquePortada.jpg", name: "Duque", type: "Proyecto arquitectónico" },
  { image: "/ImagenesProyectos/IconicPortada.jpg", name: "Iconic", type: "Proyecto arquitectónico" },
  { image: "/ImagenesProyectos/PupilosPortada.jpg", name: "Pupilos", type: "Proyecto arquitectónico" },
  { image: "/ImagenesProyectos/RomaPortada.jpg", name: "Roma", type: "Proyecto arquitectónico" },
  { image: "/ImagenesProyectos/RucartyPortada.jpg", name: "Rucarty", type: "Proyecto arquitectónico" },
  { image: "/ImagenesProyectos/UnikePortada.jpg", name: "Unike", type: "Proyecto arquitectónico" },
];

export default function Home() {
  const [heroProjects, setHeroProjects] = useState(initialHeroProjects);
  const [introState, setIntroState] = useState<"checking" | "playing" | "done">("checking");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    fetch("/api/projects", { cache: "no-store" }).then((response) => response.json()).then((catalog: ProjectCatalogEntry[]) => {
      if (catalog.length) setHeroProjects(catalog.map((project) => ({ image: project.cover, name: project.name, type: project.tagline, href: `/proyectos/${project.slug}` })));
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    const mobileScreen = window.matchMedia("(max-width: 720px)");
    const skipIntroOnMobile = () => {
      if (mobileScreen.matches) setIntroState("done");
    };

    mobileScreen.addEventListener("change", skipIntroOnMobile);
    if (mobileScreen.matches) {
      setIntroState("done");
      return () => mobileScreen.removeEventListener("change", skipIntroOnMobile);
    }

    if (window.sessionStorage.getItem("jdb-intro-seen")) {
      setIntroState("done");
      return () => mobileScreen.removeEventListener("change", skipIntroOnMobile);
    }
    setIntroState("playing");
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("jdb-intro-seen", "true");
      setIntroState("done");
    }, 9000);
    return () => {
      window.clearTimeout(timer);
      mobileScreen.removeEventListener("change", skipIntroOnMobile);
    };
  }, []);

  useEffect(() => {
    if (introState !== "playing" || !videoRef.current) return;
    void videoRef.current.play().catch(() => {
      window.sessionStorage.setItem("jdb-intro-seen", "true");
      setIntroState("done");
    });
  }, [introState]);

  const closeIntro = () => {
    window.sessionStorage.setItem("jdb-intro-seen", "true");
    setIntroState("done");
  };

  return (
    <>
      <SiteHeader active="home" />

      <main>
        <HelixHero projects={heroProjects} ready={introState === "done"} />

        <section className="intro-section" id="estudio">
          <div className="intro-grid">
            <div className="intro-media">
              <div className="intro-arch">
                <img src="/SemiPresentacion.jpg" alt="JB Estudio Arquitectónico" />
              </div>
              <span className="intro-badge" aria-hidden="true">
                <BrandLogo />
              </span>
            </div>

            <div className="intro-content">
              <h2>Sobre JB</h2>
              <span className="intro-bar" aria-hidden="true" />
              <h3>Arquitectura pensada para perdurar y destacar.</h3>
              <p>
                JB es un estudio arquitectónico con gran experiencia desarrollando y diseñando
                múltiples proyectos residenciales, comerciales y corporativos de alto impacto. Cada
                obra nace del equilibrio entre estrategia espacial, precisión técnica y estética
                atemporal, transformando ideas en espacios memorables con identidad propia que
                impulsan a marcas ganadoras a consolidar su presencia física y experiencial.
              </p>
              <a className="intro-cta" href="#proyectos">
                Ver proyectos
              </a>
            </div>
          </div>
        </section>

        <ArcProjectsCarousel projects={heroProjects} />

        <BrandDesignsSection />

        <ServicesSection />

        <TalkCtaSection />

        <SiteFooter />
      </main>

      {introState === "playing" && (
        <div
          className="intro-screen"
          role="dialog"
          aria-label="Presentación del estudio"
          onClick={closeIntro}
        >
          <video
            ref={videoRef}
            src="/AnimacionLogo.mp4"
            muted
            playsInline
            autoPlay
            preload="auto"
            onEnded={closeIntro}
            onError={closeIntro}
          />
          <button
            onClick={(event) => {
              event.stopPropagation();
              closeIntro();
            }}
          >
            Omitir intro <span>↗</span>
          </button>
        </div>
      )}
    </>
  );
}
