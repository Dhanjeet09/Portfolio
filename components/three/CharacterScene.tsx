"use client";

import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";

import Character from "./Character";
import CameraRig from "./CameraRig";
import Lighting from "./Lighting";
import SceneEnvironment from "./SceneEnvironment";
import WireframeFallback from "./WireframeFallback";
import { useMousePosition } from "./useMousePosition";
import { useScrollProgress } from "./useScrollProgress";
import { useIsMobile } from "./useIsMobile";
import { useModelAvailable } from "./useModelAvailable";

const MODEL_URL = "/models/dhanjeet-character.glb";

function Loader() {
  return (
    <Html center>
      <div className="font-label-caps text-label-caps text-white/60">Loading 3D…</div>
    </Html>
  );
}

/**
 * Safety net: if the GLB somehow fails to load mid-flight, drop the
 * character rather than crash the whole hero.
 */
class CharacterErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Hero 3D scene.
 *
 * - Model present  → full character experience (breathing, camera rig,
 *                    mouse tracking, contact shadows)
 * - Model missing  → subtle wireframe icosahedron (previous look)
 * - Reduced motion → single static frame, no animation loop
 * - Off-screen     → render loop paused (IntersectionObserver)
 */
export default function CharacterScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition();
  const scrollProgress = useScrollProgress();
  const isMobile = useIsMobile();
  const modelAvailable = useModelAvailable(MODEL_URL);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hasModel = modelAvailable === true;
  const frameloop = reduceMotion || !inView ? "never" : "always";

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
      style={{ opacity: 0.6 }}
    >
      <Canvas
        frameloop={frameloop}
        dpr={isMobile ? [1, 1.25] : [1, 2]}
        camera={{ position: [0, 0.4, isMobile ? 6.5 : 5], fov: isMobile ? 40 : 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={<Loader />}>
          <Lighting />
          {hasModel ? (
            <>
              <SceneEnvironment />
              <CharacterErrorBoundary>
                <Character scrollProgress={scrollProgress} isMobile={isMobile} />
              </CharacterErrorBoundary>
              <CameraRig
                mouseX={mouse.x}
                mouseY={mouse.y}
                scrollProgress={scrollProgress}
                isMobile={isMobile}
              />
            </>
          ) : (
            <WireframeFallback />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
