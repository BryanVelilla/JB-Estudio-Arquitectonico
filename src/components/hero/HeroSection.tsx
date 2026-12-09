"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { EffectComposer, Bloom, DepthOfField, Noise } from "@react-three/postprocessing";
import Container from "../layout/Container";
import Button from "../ui/Button";

function ArchitecturalModel() {
  const { scene } = useGLTF("/CasaFondo.glb");
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const yOffset = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.position.y = -3.5 + yOffset;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  scene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material) {
        child.material.envMapIntensity = 1.2;
        child.material.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -2.5, -3]} scale={0.65}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/CasaFondo.glb");

function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas shadows camera={{ position: [0, 0, 10], fov: 45 }}>
        <color attach="background" args={["#F2E9DA"]} />
        <fog attach="fog" args={["#F2E9DA", 8, 25]} />

        <ambientLight intensity={0.35} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.35}
          castShadow
          shadow-mapSize={[2048, 2048]}
          color="#FFF4DF"
        />
        <directionalLight position={[-10, -5, -10]} intensity={0.62} color="#A30B10" />
        <directionalLight position={[0, 5, -10]} intensity={0.8} color="#A58A70" />

        <Suspense fallback={null}>
          <ArchitecturalModel />
          <Environment preset="city" />

          <EffectComposer>
            <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} intensity={0.8} />
            <DepthOfField focusDistance={0.02} focalLength={0.05} bokehScale={2} height={480} />
            <Noise opacity={0.035} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden bg-[var(--color-background)]">
      <Hero3D />

      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_0%,rgba(242,233,218,0.18)_34%,rgba(231,216,194,0.86)_86%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(242,233,218,0.58)] via-transparent to-[var(--color-background)]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[var(--color-background)] via-[rgba(242,233,218,0.86)] to-transparent" />
      </div>

      <Container className="relative z-20 flex min-h-screen items-center justify-center pt-32 text-center">
        <div className="mx-auto flex max-w-6xl flex-col items-center">
          <p className="font-label mb-7 text-[10px] font-medium uppercase tracking-[0.55em] text-[var(--color-accent)] md:text-[11px]">
            Established MMXXV
          </p>
          <h1 className="font-title text-[clamp(4.6rem,15vw,12rem)] font-bold uppercase leading-[0.78] tracking-[-0.04em] text-[var(--color-metallic)]">
            Projects
          </h1>
          <p className="mt-8 max-w-2xl text-[clamp(1rem,1.55vw,1.35rem)] leading-relaxed text-[var(--color-text-secondary)]">
            Arquitectura limpia, precisa y atemporal para espacios de calidad que se sienten tan
            bien como se ven.
          </p>
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Button href="#showcase" variant="primary" radius="pill" className="w-full sm:w-auto">
              Explorar obras
            </Button>
            <Button href="#contact" variant="outline" radius="pill" className="w-full sm:w-auto">
              Agendar consulta
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
