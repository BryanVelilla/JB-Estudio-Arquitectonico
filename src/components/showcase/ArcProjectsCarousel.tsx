"use client";

import { useEffect, useRef, useState } from "react";

export type ArcProjectItem = {
  image: string;
  name: string;
};

type ArcProjectsCarouselProps = {
  projects: ArcProjectItem[];
};

export default function ArcProjectsCarousel({ projects }: ArcProjectsCarouselProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const [dragging, setDragging] = useState(false);

  const posRef = useRef(0);
  const velRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastXRef = useRef(0);
  const count = projects.length;

  useEffect(() => {
    if (count === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastT = performance.now();

    const renderArc = (now: number) => {
      const dt = Math.min(64, now - lastT) / 1000;
      lastT = now;

      if (!reduce && !isDraggingRef.current) {
        // Slow continuous sequential drift + inertial momentum from drag
        posRef.current += dt * 0.18 + velRef.current;
        velRef.current *= 0.94;
      }

      const radius = window.innerWidth < 720 ? 680 : 1080;
      const stepDeg = 15;

      for (let i = 0; i < count; i++) {
        const el = cardsRef.current[i];
        if (!el) continue;

        let offset = (i - posRef.current) % count;
        if (offset > count / 2) offset -= count;
        if (offset < -count / 2) offset += count;

        const absOffset = Math.abs(offset);
        const angleDeg = offset * stepDeg;
        const angleRad = (angleDeg * Math.PI) / 180;
        const x = Math.sin(angleRad) * radius;
        const y = (1 - Math.cos(angleRad)) * radius;
        const scale = absOffset < 0.5 ? 1 : Math.max(0.84, 1 - absOffset * 0.06);
        const opacity = absOffset > 2.4 ? 0 : Math.max(0, 1 - absOffset * 0.24);
        const isCenter = absOffset < 0.45;

        el.style.transform = `translate(-50%, 0) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(20 - absOffset));
        el.classList.toggle("is-active", isCenter);
      }

      if (!reduce) {
        rafId = window.requestAnimationFrame(renderArc);
      }
    };

    renderArc(performance.now());
    if (!reduce) {
      rafId = window.requestAnimationFrame(renderArc);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [count]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const deltaCards = -dx / 240;
    posRef.current += deltaCards;
    velRef.current = deltaCards * 0.65;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section className="projects-section" id="proyectos">
      <div className="arc-header">
        <h2>Proyectos Arquitectónicos</h2>
      </div>

      <div
        ref={stageRef}
        className={`arc-stage${dragging ? " is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Carrusel de proyectos realizados"
      >
        <div className="arc-track">
          {projects.map((project, index) => (
            <div
              key={project.name}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="arc-card"
            >
              <img src={project.image} alt={project.name} draggable={false} />
              <span className="arc-card__scrim" aria-hidden="true" />
              <span className="arc-card__name">{project.name}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="arc-tagline">solo marcas ganadoras</p>
    </section>
  );
}
