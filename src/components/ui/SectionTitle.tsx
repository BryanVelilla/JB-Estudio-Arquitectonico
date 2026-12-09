"use client";

import { cn } from "@/lib/helpers";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  titleClassName?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  titleClassName,
}: SectionTitleProps) {
  const alignMap = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  };

  return (
    <div className={cn("flex flex-col gap-4", alignMap[align], className)}>
      {eyebrow && (
        <div className="flex items-center gap-4">
          {align === "center" && (
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-crimson/40" />
          )}
          <p className="font-grandeur text-[11px] uppercase tracking-[0.4em] text-crimson">
            {eyebrow}
          </p>
          {align !== "right" && (
            <span className="h-px w-12 bg-crimson/60" />
          )}
          {align === "center" && (
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-crimson/40" />
          )}
        </div>
      )}

      <h2
        className={cn(
          "font-beli font-light text-bone leading-tight",
          titleClassName
        )}
        style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="font-grandeur font-light text-slate leading-relaxed max-w-xl"
          style={{ fontSize: "clamp(0.85rem, 1.1vw, 1rem)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}