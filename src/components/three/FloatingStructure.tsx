"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function ArchitecturalSlab({
  position,
  rotation,
  scale,
  color = "#D8C4A8",
  delay = 0,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  color?: string;
  delay?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() + delay;
    ref.current.position.y = position[1] + Math.sin(t * 0.3) * 0.08;
    ref.current.rotation.y += 0.001;
  });

  return (
    <mesh
      ref={ref}
      position={position}
      rotation={rotation ?? [0, 0, 0]}
      scale={scale ?? [1, 1, 1]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        roughness={0.1}
        metalness={0.8}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

function GlassPanel({
  position,
  rotation,
  scale,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 0.25 + 1.5) * 0.12;
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.05;
  });

  return (
    <mesh
      ref={ref}
      position={position}
      rotation={rotation ?? [0, 0, 0]}
      scale={scale ?? [1, 1, 1]}
    >
      <boxGeometry args={[1, 1, 0.04]} />
      <MeshTransmissionMaterial
        backside
        samples={4}
        thickness={0.3}
        roughness={0.05}
        transmissionSampler
        chromaticAberration={0.06}
        anisotropicBlur={0.1}
        distortion={0.2}
        distortionScale={0.2}
        temporalDistortion={0.1}
        color="#A30B10"
        transmission={0.95}
      />
    </mesh>
  );
}

function ParticleField() {
  const count = 280;
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#9A9A9A"
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

function CrimsonLine({
  start,
  end,
}: {
  start: [number, number, number];
  end: [number, number, number];
}) {
  const ref = useRef<THREE.Line>(null);

  const points = useMemo(
    () => [new THREE.Vector3(...start), new THREE.Vector3(...end)],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(points);
    return g;
  }, [points]);

  const material = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#7B0205",
        transparent: true,
        opacity: 0.4,
      }),
    []
  );

  const line = useMemo(() => new THREE.Line(geometry, material), [geometry, material]);

  useFrame((state) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.LineBasicMaterial;
    mat.opacity = 0.3 + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.2;
  });

  return <primitive ref={ref} object={line} />;
}

export default function FloatingStructure() {
  return (
    <group>
      <ParticleField />

      {/* Central tower */}
      <ArchitecturalSlab
        position={[0, 0.5, 0]}
        scale={[0.12, 4, 0.12]}
        color="#CBB596"
        rotation={[0, Math.PI / 4, 0]}
      />

      {/* Horizontal platform */}
      <ArchitecturalSlab
        position={[0, -0.8, 0]}
        scale={[2.5, 0.06, 0.8]}
        color="#E0CBAE"
        delay={1}
      />

      {/* Left wing */}
      <ArchitecturalSlab
        position={[-1.8, 0, -0.4]}
        scale={[0.06, 2.2, 0.06]}
        color="#D8C4A8"
        delay={2}
      />

      {/* Right wing */}
      <ArchitecturalSlab
        position={[1.8, 0.3, -0.4]}
        scale={[0.06, 1.6, 0.06]}
        color="#D8C4A8"
        delay={3}
      />

      {/* Glass accent panels */}
      <GlassPanel
        position={[-0.9, 0.6, 0.6]}
        rotation={[0, -0.2, 0.05]}
        scale={[1.2, 1.8, 1]}
      />
      <GlassPanel
        position={[0.7, -0.2, -0.2]}
        rotation={[0.1, 0.3, -0.03]}
        scale={[0.8, 1.2, 1]}
      />

      {/* Floating accent boxes */}
      <ArchitecturalSlab
        position={[-2.5, 0.8, -1]}
        scale={[0.3, 0.3, 0.3]}
        color="#7B0205"
        delay={1.5}
        rotation={[0.3, 0.5, 0.1]}
      />
      <ArchitecturalSlab
        position={[2.8, -0.5, -0.8]}
        scale={[0.15, 0.8, 0.15]}
        color="#4F0103"
        delay={2.5}
      />
      <ArchitecturalSlab
        position={[0.6, 2.5, -1.2]}
        scale={[0.5, 0.04, 0.5]}
        color="#CBB596"
        delay={0.5}
        rotation={[0, 0.8, 0]}
      />

      {/* Structural lines */}
      <CrimsonLine start={[-3, -2, 0]} end={[3, 2, 0]} />
      <CrimsonLine start={[0, -3, -1]} end={[0, 3, -1]} />
      <CrimsonLine start={[-2, 0, -2]} end={[2, 0, 1]} />
    </group>
  );
}
