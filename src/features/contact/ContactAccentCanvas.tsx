"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { WebGLErrorBoundary } from "@/components/atoms/WebGLErrorBoundary";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

interface PrismMeshProps {
  reduceMotion: boolean;
}

function PrismMesh({ reduceMotion }: PrismMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) {
      return;
    }

    if (reduceMotion) {
      mesh.rotation.set(0.45, 0.62, 0.15);
      return;
    }

    const dt = Math.min(delta, 1 / 30);
    mesh.rotation.y += dt * 0.45;
    mesh.rotation.x += dt * 0.2;
    mesh.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.08;
  });

  return (
    <mesh ref={meshRef} scale={1.15}>
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        color="#7C3AED"
        metalness={0.25}
        roughness={0.08}
        clearcoat={1}
        iridescence={1}
        iridescenceIOR={1.45}
        emissive="#38BDF8"
        emissiveIntensity={0.22}
      />
    </mesh>
  );
}

function PrismFallback() {
  return (
    <div
      aria-hidden="true"
      className="size-full rounded-2xl bg-gradient-to-br from-accent-primary/25 via-accent-glow/20 to-accent-rim/20"
    />
  );
}

/**
 * Lightweight 3D crystal prism accent for the Contact sheet, paused off-screen.
 */
export default function ContactAccentCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionPreference();
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: "100px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} aria-hidden="true" className="size-24 sm:size-28">
      <WebGLErrorBoundary fallback={<PrismFallback />}>
        <Suspense fallback={<PrismFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={isInView && !reduceMotion ? "always" : "demand"}
            camera={{ position: [0, 0, 3.8], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.85} />
            <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFFFFF" />
            <pointLight position={[-3, -2, 3]} intensity={14} color="#38BDF8" />
            <PrismMesh reduceMotion={reduceMotion} />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
