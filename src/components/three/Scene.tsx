"use client";

import { Suspense } from "react";
import Lighting from "./Lighting";
import FloatingStructure from "./FloatingStructure";
import CameraRig from "./Camerarig";
import Environment from "./Environment";

export default function Scene() {
  return (
    <>
      <CameraRig />
      <Environment />
      <Lighting />
      <Suspense fallback={null}>
        <FloatingStructure />
      </Suspense>
    </>
  );
}