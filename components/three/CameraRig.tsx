"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CameraRigProps {
  mouseX: number;
  mouseY: number;
  scrollProgress: number;
  isMobile?: boolean;
}

/**
 * Smoothly steers the camera from normalized mouse position and
 * page scroll, always keeping the character framed.
 */
export default function CameraRig({
  mouseX,
  mouseY,
  scrollProgress,
  isMobile = false,
}: CameraRigProps) {
  useFrame(({ camera }) => {
    const mouseStrength = isMobile ? 0.03 : 0.12;

    const targetX = mouseX * mouseStrength;
    const targetY = mouseY * mouseStrength;

    const scrollX = THREE.MathUtils.lerp(0, 0.45, scrollProgress);
    const scrollY = THREE.MathUtils.lerp(0, -0.5, scrollProgress);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX + scrollX, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY + scrollY, 0.035);

    camera.lookAt(0, isMobile ? 0.3 : 0.6, 0);
  });

  return null;
}
