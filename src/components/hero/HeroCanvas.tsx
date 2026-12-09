"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Scene from "@/components/three/Scene";

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 55, near: 0.1, far: 100 }}
        shadows
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: 4, // ACESFilmicToneMapping
          toneMappingExposure: 0.85,
        }}
        style={{ background: "#F2E9DA" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* Cinematic vignette overlays */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-obsidian/70 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-obsidian to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-obsidian/50 to-transparent pointer-events-none" />
    </div>
  );
}
