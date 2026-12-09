"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/helpers";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  variant?: "dark" | "crimson";
}

export default function GlassCard({
  children,
  className,
  hover = false,
  variant = "dark",
}: GlassCardProps) {
  const variants = {
    dark: "bg-ash/40 border border-bone/5 backdrop-blur-xl",
    crimson: "bg-crimson/5 border border-crimson/15 backdrop-blur-xl",
  };

  return (
    <div
      className={cn(
        "rounded-none",
        variants[variant],
        hover &&
          "transition-all duration-500 hover:border-bone/15 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40",
        className
      )}
    >
      {children}
    </div>
  );
}