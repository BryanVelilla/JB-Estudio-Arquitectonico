"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { lerp } from "@/lib/helpers";

export default function CameraRig() {
  const { camera } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Slow autonomous drift
    const autoX = Math.sin(t * 0.08) * 0.6;
    const autoY = Math.cos(t * 0.05) * 0.25;

    // Smooth toward target
    currentRef.current.x = lerp(currentRef.current.x, mouseRef.current.x * 0.8 + autoX, 0.02);
    currentRef.current.y = lerp(currentRef.current.y, mouseRef.current.y * 0.5 + autoY, 0.02);

    camera.position.x = currentRef.current.x;
    camera.position.y = currentRef.current.y;
    camera.position.z = lerp(camera.position.z, 5 + Math.sin(t * 0.06) * 0.3, 0.01);

    camera.lookAt(new THREE.Vector3(0, 0, 0));
  });

  // Track mouse
  if (typeof window !== "undefined") {
    window.addEventListener(
      "mousemove",
      (e) => {
        mouseRef.current = {
          x: ((e.clientX / window.innerWidth) * 2 - 1) * 1.2,
          y: (-(e.clientY / window.innerHeight) * 2 + 1) * 0.6,
        };
      },
      { passive: true }
    );
  }

  return null;
}