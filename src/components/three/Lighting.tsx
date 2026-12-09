"use client";

export default function Lighting() {
  return (
    <>
      {/* Ambient base */}
      <ambientLight intensity={0.22} color="#F2E9DA" />

      {/* Main dramatic key light — warm bone */}
      <directionalLight
        position={[8, 12, 5]}
        intensity={1.6}
        color="#F0EAE0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Crimson accent — left rim */}
      <pointLight
        position={[-8, 2, -3]}
        intensity={3}
        color="#A30B10"
        distance={20}
        decay={2}
      />

      {/* Soft fill from below */}
      <pointLight
        position={[0, -4, 4]}
        intensity={0.4}
        color="#7B0205"
        distance={12}
        decay={2}
      />

      {/* Cool backlight */}
      <directionalLight
        position={[-5, 8, -10]}
        intensity={0.3}
        color="#A58A70"
      />

      {/* Subtle top-down atmosphere */}
      <hemisphereLight
        args={["#F2E9DA", "#8B6A4B", 0.34]}
      />
    </>
  );
}
