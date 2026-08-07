"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface CharacterProps {
  scrollProgress: number;
  isMobile?: boolean;
}

/**
 * Loads `public/models/dhanjeet-character.glb` and drives it with:
 * - idle breathing + natural body sway
 * - scroll-based rotation/position movement
 * - (Level 2) animation clips if the GLB ships any — a default
 *   Idle/breathing clip is started automatically when present.
 */
export default function Character({
  scrollProgress,
  isMobile = false,
}: CharacterProps) {
  const group = useRef<THREE.Group>(null);

  const { scene, animations } = useGLTF("/models/dhanjeet-character.glb");
  const { actions } = useAnimations(animations, group);

  // Start the idle clip if the GLB contains one (case-insensitive fallbacks).
  useEffect(() => {
    if (!actions) return;
    const idle =
      actions["Idle"] ??
      actions["idle"] ??
      actions["Breathing"] ??
      actions["breathing"];

    if (idle) {
      idle.reset().fadeIn(0.5).play();
    }
    return () => {
      idle?.fadeOut(0.3);
    };
  }, [actions]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;

    const elapsed = state.clock.elapsedTime;

    // Idle breathing (subtle vertical bob).
    const breathing = Math.sin(elapsed * 1.5) * 0.015;

    // Natural body sway around the Z axis.
    const sway = Math.sin(elapsed * 0.7) * 0.015;
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, sway, 0.05);

    // Scroll-based turn: 0 → 1 = complete page scroll.
    const targetRotationY = THREE.MathUtils.lerp(-0.05, 0.18, scrollProgress);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRotationY, 0.05);

    // Character drifts slightly down as the user scrolls.
    const targetY = THREE.MathUtils.lerp(0, -0.7, scrollProgress);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY + breathing, 0.05);

    // Mobile = dampen the sway.
    if (isMobile) {
      g.rotation.z *= 0.5;
    }
  });

  return (
    <group ref={group} dispose={null} scale={isMobile ? 1.45 : 1.8}>
      <primitive object={scene} />
    </group>
  );
}
