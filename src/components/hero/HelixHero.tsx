"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type HelixProjectItem = {
  image: string;
  name: string;
  type: string;
  href?: string;
};

type MessageSegment =
  | { text: string; italic?: boolean }
  | { br: true };

const HERO_MESSAGES: MessageSegment[][] = [
  [{ text: "Cada espacio " }, { text: "empieza", italic: true }, { br: true }, { text: "con una idea." }],
  [{ text: "Una idea " }, { text: "que", italic: true }, { text: " habita." }],
  [{ text: "Que conecta." }],
  [{ text: "Que " }, { text: "permanece", italic: true }, { br: true }, { text: "en el tiempo." }],
  [{ text: "JB " }, { text: "es arquitectura", italic: true }, { br: true }, { text: "con identidad." }],
];

const HELIX_CARD_COUNT = 24;

function buildHelixCards(projects: HelixProjectItem[]): HelixProjectItem[] {
  return Array.from({ length: HELIX_CARD_COUNT }, (_, index) => projects[index % projects.length]);
}

function renderSplitText(text: string) {
  return text.split(/(\s+)/).map((token, tokenIndex) => {
    if (!token) return null;
    if (/^\s+$/.test(token)) {
      return <Fragment key={`sp-${tokenIndex}`}> </Fragment>;
    }
    return (
      <span
        key={`w-${tokenIndex}`}
        style={{ display: "inline-block", whiteSpace: "nowrap" }}
      >
        {Array.from(token).map((char, charIndex) => (
          <span key={`c-${charIndex}`} className="ch">
            {char}
          </span>
        ))}
      </span>
    );
  });
}

type HelixHeroProps = {
  projects: HelixProjectItem[];
  ready?: boolean;
};

export default function HelixHero({ projects, ready = true }: HelixHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLDivElement>(null);
  const helixRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const linesRef = useRef<Array<HTMLParagraphElement | null>>([]);

  const helixCards = buildHelixCards(projects);

  // 3D cylindrical helix geometry + scroll-driven angular velocity
  useEffect(() => {
    const hero = heroRef.current;
    const helix = helixRef.current;
    if (!hero || !helix) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = helixCards.length;
    const STEP_A = 720 / N; // Exact 2 full turns (720 deg) across all cards

    let cw = 170;
    let R = 527;
    let stepY = 56;
    let total = stepY * N;

    const measure = () => {
      cw = Math.max(96, Math.min(170, window.innerWidth * 0.11));
      R = cw * (window.innerWidth < 700 ? 2.1 : 3.1);
      stepY = Math.max(cw * 0.3, (window.innerHeight * 1.5) / N);
      total = stepY * N;
      helix.style.setProperty("--cw", `${cw}px`);
      cardsRef.current.forEach((card) => {
        if (card) card.style.setProperty("--cw", `${cw}px`);
      });
    };

    let rot = 0;
    let vel = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let heroVisible = true;
    let rafId = 0;

    const drawFrame = (t: number) => {
      const dt = Math.min(64, t - lastT) / 1000;
      lastT = t;
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      vel += dy * 0.06;
      vel *= 0.92;
      if (!reduce) rot += dt * 9 + vel;

      if (heroVisible) {
        const shift = (rot / STEP_A) * stepY;
        for (let i = 0; i < N; i++) {
          let y = (i * stepY - shift) % total;
          if (y < 0) y += total;
          y -= total / 2;
          const ang = i * STEP_A + rot;
          const face = (Math.cos((ang * Math.PI) / 180) + 1) / 2;
          const edge =
            1 - Math.min(1, Math.max(0, (Math.abs(y) - total * 0.32) / (total * 0.18)));
          const el = cardsRef.current[i];
          if (!el) continue;
          el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotateY(${ang.toFixed(2)}deg) translateZ(${R.toFixed(0)}px)`;
          el.style.opacity = (edge * (0.25 + 0.75 * face)).toFixed(3);
          el.style.filter = `brightness(${(0.35 + 0.65 * face).toFixed(2)})`;
          el.style.pointerEvents = face > 0.7 ? "auto" : "none";
        }
        helix.style.transform = "rotateX(-6deg) rotateZ(-4deg)";
      }
    };

    const tick = (t: number) => {
      drawFrame(t);
      rafId = window.requestAnimationFrame(tick);
    };

    measure();
    drawFrame(performance.now());

    const onResize = () => {
      measure();
      if (reduce) drawFrame(performance.now());
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
    });
    observer.observe(hero);

    if (!reduce) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [helixCards.length]);

  // GSAP ScrollTrigger stage recession
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(stage, {
        scale: 0.8,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  // Entrance zoom + kinetic character-by-character messages once intro finishes
  useEffect(() => {
    if (!ready) return;
    const hero = heroRef.current;
    const enter = enterRef.current;
    if (!hero || !enter) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = linesRef.current.filter((l): l is HTMLParagraphElement => l !== null);
    if (!lines.length) return;

    if (reduce) {
      gsap.set(lines[lines.length - 1], { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(enter, {
        scale: 1.35,
        yPercent: 12,
        duration: 1.7,
        ease: "power3.out",
      });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
      lines.forEach((line) => {
        const chars = line.querySelectorAll(".ch");
        gsap.set(line, { opacity: 1 });
        gsap.set(chars, { yPercent: 110, opacity: 0, rotate: 6 });
        tl.to(chars, {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.7,
          stagger: 0.018,
          ease: "power3.out",
        }).to(
          chars,
          {
            yPercent: -90,
            opacity: 0,
            duration: 0.45,
            stagger: 0.01,
            ease: "power2.in",
          },
          "+=1.5"
        );
      });
    }, hero);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="hero" id="inicio" ref={heroRef} aria-label="Inicio">
      <div className="helix-stage" ref={stageRef} aria-hidden="true">
        <div className="helix-enter" ref={enterRef}>
          <div className="helix" ref={helixRef}>
            {helixCards.map((project, index) => (
              <a
                key={`${project.image}-${index}`}
                ref={(element) => {
                  cardsRef.current[index] = element;
                }}
                className="helix__card"
                href={project.href ?? "#proyectos"}
                aria-label={`${project.name}, ${project.type}`}
                tabIndex={-1}
              >
                <img src={project.image} alt="" loading="eager" decoding="async" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__veil" aria-hidden="true" />

      <h1 className="sr-only">
        JB Estudio Arquitectónico. Diseño arquitectura con intención: lugares que conectan con
        quienes los habitan y permanecen en el tiempo.
      </h1>

      <div className="hero__msg" aria-hidden="true">
        {HERO_MESSAGES.map((segments, lineIndex) => (
          <p
            key={lineIndex}
            className="hero__line"
            ref={(element) => {
              linesRef.current[lineIndex] = element;
            }}
          >
            {segments.map((seg, segIndex) => {
              if ("br" in seg) return <br key={`br-${segIndex}`} />;
              if (seg.italic) {
                return <em key={`em-${segIndex}`}>{renderSplitText(seg.text)}</em>;
              }
              return <Fragment key={`tx-${segIndex}`}>{renderSplitText(seg.text)}</Fragment>;
            })}
          </p>
        ))}
      </div>

      <div className="hero__foot">
        <span>
          Estudio arquitectónico
          <br />
          Barranquilla · Colombia
        </span>
        <a className="hero__down" href="#estudio" aria-label="Bajar">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M7 1v12M1.5 7.5 7 13l5.5-5.5" />
          </svg>
        </a>
      </div>
    </section>
  );
}
