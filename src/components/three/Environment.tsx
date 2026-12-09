"use client";

import { Environment as DreiEnvironment } from "@react-three/drei";

export default function Environment() {
  return (
    <>
      <DreiEnvironment preset="city" environmentIntensity={0.15} />
      {/* Fog for depth */}
      <fog attach="fog" args={["#F2E9DA", 8, 22]} />
    </>
  );
}
