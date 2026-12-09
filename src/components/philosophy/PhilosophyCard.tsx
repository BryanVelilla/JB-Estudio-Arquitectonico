"use client";

import { useState } from "react";
import type { PhilosophyCard as PhilosophyCardType } from "@/types";

interface PhilosophyCardProps {
  card: PhilosophyCardType;
  index: number;
  isVisible: boolean;
}

export default function PhilosophyCard({
  card,
  index,
  isVisible,
}: PhilosophyCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative border-t border-bone/8 pt-10 pb-8 cursor-default"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s, transform 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`,
        borderColor: hovered
          ? "rgba(122, 28, 28, 0.4)"
          : "rgba(245, 245, 245, 0.06)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-hover
    >
      {/* Line accent on hover */}
      <div
        className="absolute top-0 left-0 h-px bg-crimson transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ width: hovered ? "100%" : "0%" }}
      />

      {/* Icon */}
      <div className="mb-8 flex items-center justify-between">
        <span
          className="font-beli text-4xl text-crimson/60 group-hover:text-crimson transition-colors duration-500"
          aria-hidden
        >
          {card.icon}
        </span>
        <span className="font-grandeur text-[9px] tracking-[0.4em] text-slate/30 uppercase">
          0{card.id}
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-beli font-light text-bone mb-4 leading-tight transition-colors duration-300"
        style={{ fontSize: "clamp(1.5rem, 2.2vw, 2rem)" }}
      >
        {card.title}
      </h3>

      {/* Description */}
      <p className="font-grandeur font-light text-slate leading-relaxed text-[0.88rem]">
        {card.description}
      </p>
    </div>
  );
}