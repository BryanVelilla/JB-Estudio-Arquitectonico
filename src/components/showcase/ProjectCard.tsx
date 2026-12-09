"use client";

import { useState } from "react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
}

export default function ProjectCard({
  project,
  index,
  isVisible,
}: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative cursor-default"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(60px)",
        transition: `opacity 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s, transform 1s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-hover
    >
      {/* Image placeholder */}
      <div
        className="relative w-full aspect-[4/3] overflow-hidden mb-6"
        style={{ background: project.imagePlaceholder }}
      >
        {/* Architectural grid overlay */}
        <div
          className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(245,245,245,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(245,245,245,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />

        {/* Diagonal accent */}
        <div className="absolute bottom-0 right-0 w-16 h-16">
          <div className="absolute bottom-0 right-0 w-full h-px bg-crimson/60" />
          <div className="absolute bottom-0 right-0 w-px h-full bg-crimson/60" />
        </div>

        {/* Category label */}
        <div className="absolute top-4 left-4">
          <span className="font-grandeur text-[9px] uppercase tracking-[0.35em] text-bone/50 bg-obsidian/60 backdrop-blur-sm px-3 py-1.5">
            {project.category}
          </span>
        </div>

        {/* Year */}
        <div className="absolute top-4 right-4">
          <span className="font-grandeur text-[9px] text-bone/30 tracking-widest">
            {project.year}
          </span>
        </div>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 bg-crimson/10 transition-opacity duration-500"
          style={{ opacity: hovered ? 1 : 0 }}
        />

        {/* Decorative structure in "image" */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-24 h-32 opacity-20">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-bone -translate-x-1/2" />
            <div className="absolute left-0 right-0 top-1/2 h-px bg-bone -translate-y-1/2" />
            <div className="absolute left-1/4 top-1/4 w-1/2 h-1/2 border border-bone/50" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3
            className="font-beli font-light text-bone mb-1 group-hover:text-bone/80 transition-colors duration-300"
            style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.6rem)" }}
          >
            {project.title}
          </h3>
          <p className="font-grandeur text-[11px] text-slate/50 uppercase tracking-[0.3em] mb-3">
            {project.location}
          </p>
          <p className="font-grandeur text-[11px] text-slate/60 leading-relaxed max-w-xs">
            {project.description}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-grandeur text-[9px] uppercase tracking-[0.3em] text-crimson/60 border border-crimson/15 px-2.5 py-1"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Bottom line on hover */}
      <div
        className="mt-6 h-px bg-crimson transition-all duration-700"
        style={{ width: hovered ? "100%" : "20px" }}
      />
    </div>
  );
}