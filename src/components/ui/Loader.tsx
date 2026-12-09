"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const duration = 2400;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.round(pct));

      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setHiding(true);
          setTimeout(() => setIsLoading(false), 800);
        }, 200);
      }
    };

    requestAnimationFrame(tick);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-obsidian flex flex-col items-center justify-center transition-opacity duration-700 ${hiding ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* Logo mark */}
      <div className="mb-12 flex flex-col items-center gap-3">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-crimson to-transparent" />
        <p
          className="font-beli text-bone/60 tracking-[0.5em] text-[9px] uppercase"
          style={{ letterSpacing: "0.5em" }}
        >
          Estudio Vértice
        </p>
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-crimson/40 to-transparent" />
      </div>

      {/* Progress */}
      <div className="flex flex-col items-center gap-4 w-48">
        <div className="w-full h-px bg-bone/10 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-crimson transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-grandeur text-slate text-[9px] tracking-widest tabular-nums">
          {String(progress).padStart(3, "0")}
        </span>
      </div>
    </div>
  );
}