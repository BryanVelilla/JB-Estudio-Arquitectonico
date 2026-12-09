"use client";

import { useEffect, useRef } from "react";
import { lerp } from "@/lib/helpers";

interface CameraTarget {
  x: number;
  y: number;
}

export function useCameraMovement(intensity: number = 0.02) {
  const target = useRef<CameraTarget>({ x: 0, y: 0 });
  const current = useRef<CameraTarget>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      target.current = {
        x: ((e.clientX / innerWidth) * 2 - 1) * intensity,
        y: (-(e.clientY / innerHeight) * 2 + 1) * intensity,
      };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [intensity]);

  const tick = () => {
    current.current.x = lerp(current.current.x, target.current.x, 0.05);
    current.current.y = lerp(current.current.y, target.current.y, 0.05);
    return current.current;
  };

  return { tick, current };
}