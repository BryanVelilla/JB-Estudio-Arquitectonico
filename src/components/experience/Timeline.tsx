"use client";

import { TIMELINE } from "@/lib/Constants";

interface TimelineProps {
  isVisible: boolean;
}

export default function Timeline({ isVisible }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-0 top-0 w-px bg-gradient-to-b from-crimson via-crimson/30 to-transparent transition-all duration-1000"
        style={{ height: isVisible ? "100%" : "0%", transitionDelay: "0.3s" }}
      />

      <div className="flex flex-col gap-0">
        {TIMELINE.map((entry, i) => (
          <div
            key={i}
            className="pl-10 pb-14 relative"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-30px)",
              transition: `opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.15}s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.15}s`,
            }}
          >
            {/* Dot */}
            <div className="absolute left-0 top-1.5 w-2 h-2 -translate-x-[3px]">
              <div className="w-full h-full rounded-full bg-crimson" />
              <div className="absolute inset-0 rounded-full bg-crimson/30 scale-150 animate-ping" style={{ animationDuration: "2.5s", animationDelay: `${i * 0.4}s` }} />
            </div>

            {/* Year */}
            <p className="font-grandeur text-[9px] uppercase tracking-[0.4em] text-crimson mb-3">
              {entry.year}
            </p>

            {/* Role */}
            <h4
              className="font-beli font-light text-bone mb-1"
              style={{ fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)" }}
            >
              {entry.title}
            </h4>

            {/* Company */}
            <p className="font-grandeur text-[11px] uppercase tracking-[0.25em] text-slate mb-4">
              {entry.company}
            </p>

            {/* Description */}
            <p className="font-grandeur font-light text-slate/70 text-[11px] leading-relaxed max-w-md">
              {entry.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}