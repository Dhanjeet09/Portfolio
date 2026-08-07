"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Graceful-fallback visual — the subtle wireframe icosahedron that
 * previously lived in HeroScene.tsx, ported to React Three Fiber.
 * Shown until `public/models/dhanjeet-character.glb` is provided.
 */
export default function WireframeFallback() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    m.rotation.y = state.clock.elapsedTime * 0.15;
    m.rotation.x = state.clock.elapsedTime * 0.08;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshStandardMaterial
        color="#2563eb"
        metalness={0.3}
        roughness={0.5}
        wireframe
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}
