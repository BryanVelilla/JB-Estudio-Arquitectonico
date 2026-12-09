"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import Container from "../layout/Container";

function TunnelScene() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Track scroll locally for the canvas
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress through this specific section
      const section = document.getElementById("immersive-3d");
      if (!section) return;
      
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // when rect.top is at bottom of screen -> progress 0
      // when rect.bottom is at top of screen -> progress 1
      const totalScroll = rect.height + viewportHeight;
      const scrolled = viewportHeight - rect.top;
      
      let progress = scrolled / totalScroll;
      progress = Math.max(0, Math.min(1, progress));
      
      scrollRef.current = progress;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      // Move camera or scene based on scroll progress
      // We'll move the scene towards the camera
      const targetZ = scrollRef.current * 20; // move 20 units
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, scrollRef.current * Math.PI * 0.25, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[0, 0, -i * 2]} castShadow receiveShadow>
          <boxGeometry args={[8, 8, 0.2]} />
          <meshStandardMaterial 
            color="#D8C4A8" 
            roughness={0.1} 
            metalness={0.8}
            wireframe={i % 3 === 0}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Immersive3DSection() {
  return (
    <section id="immersive-3d" className="relative min-h-[72vh] overflow-hidden bg-[var(--color-background)]">
      <div className="relative min-h-[72vh] w-full overflow-hidden flex items-center justify-center">
        
        <div className="absolute inset-0 z-0">
          <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
            <color attach="background" args={["#F2E9DA"]} />
            <fog attach="fog" args={["#F2E9DA", 2, 15]} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
            <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#A30B10" />
            
            <TunnelScene />
            <Environment preset="city" />
          </Canvas>
        </div>

        <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_50%_45%,transparent_0%,rgba(242,233,218,0.20)_42%,rgba(231,216,194,0.82)_100%)]" />

        <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center text-center">
          <Container className="flex flex-col items-center">
            <div className="section-kicker mb-6">Spatial simulation</div>
            <h2 className="max-w-5xl font-title text-[var(--text-title)] leading-[0.95] text-[var(--color-text-main)] drop-shadow-lg">
              Adentrate en la profundidad del espacio.
            </h2>
            <p className="mt-6 max-w-xl text-[var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
              Un interludio inmersivo que traduce nuestro pensamiento volumetrico en movimiento,
              escala y atmosfera.
            </p>
          </Container>
        </div>
      </div>
    </section>
  );
}
