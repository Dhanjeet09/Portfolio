"use client";

import { ContactShadows } from "@react-three/drei";

/**
 * Grounds the character so it doesn't look like it's floating.
 * Rendered client-side only — no network dependency.
 */
export default function SceneEnvironment() {
  return (
    <ContactShadows
      position={[0, -1.8, 0]}
      opacity={0.45}
      scale={8}
      blur={2.5}
      far={4}
    />
  );
}
