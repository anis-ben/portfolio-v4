"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { WebGLErrorBoundary } from "@/components/atoms/WebGLErrorBoundary";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

interface FloatingAccentsSceneProps {
  reduceMotion: boolean;
}

/**
 * Four lightweight glossy/iridescent sculptural primitives framing the ABOUT ME composition.
 * Single WebGL context for minimal GPU overhead, with animations strictly in useFrame.
 */
function FloatingAccentsScene({ reduceMotion }: FloatingAccentsSceneProps) {
  const topLeftRef = useRef<THREE.Mesh>(null);
  const topRightRef = useRef<THREE.Mesh>(null);
  const bottomLeftRef = useRef<THREE.Mesh>(null);
  const bottomRightRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const tl = topLeftRef.current;
    const tr = topRightRef.current;
    const bl = bottomLeftRef.current;
    const br = bottomRightRef.current;

    if (!tl || !tr || !bl || !br || reduceMotion) {
      return;
    }

    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 1 / 30);

    tl.rotation.y += dt * 0.45;
    tl.rotation.x += dt * 0.22;
    tl.position.y = 1.48 + Math.sin(t * 0.9) * 0.14;

    tr.rotation.y -= dt * 0.38;
    tr.rotation.z += dt * 0.25;
    tr.position.y = 1.38 + Math.cos(t * 0.85) * 0.16;

    bl.rotation.x += dt * 0.3;
    bl.rotation.z -= dt * 0.25;
    bl.position.y = -1.35 + Math.sin(t * 1.05 + 1.2) * 0.14;

    br.rotation.y += dt * 0.42;
    br.rotation.x -= dt * 0.28;
    br.position.y = -1.45 + Math.cos(t * 0.95 + 0.7) * 0.15;
  });

  return (
    <group>
      {/* Top-Left Iridescent Torus Crescent */}
      <mesh ref={topLeftRef} position={[-3.85, 1.48, -0.4]} rotation={[0.5, 0.4, 0.2]}>
        <torusGeometry args={[0.42, 0.14, 24, 48, Math.PI * 1.45]} />
        <meshPhysicalMaterial
          color="#1D2B4E"
          metalness={0.5}
          roughness={0.14}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.38}
          emissive="#38BDF8"
          emissiveIntensity={0.28}
        />
      </mesh>

      {/* Top-Right Faceted Glass Crystal */}
      <mesh ref={topRightRef} position={[3.9, 1.38, -0.3]} rotation={[0.4, 0.6, 0.1]}>
        <octahedronGeometry args={[0.48, 0]} />
        <meshPhysicalMaterial
          color="#241545"
          metalness={0.35}
          roughness={0.08}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.45}
          emissive="#7C3AED"
          emissiveIntensity={0.42}
        />
      </mesh>

      {/* Bottom-Left Glossy Violet Ring */}
      <mesh ref={bottomLeftRef} position={[-3.65, -1.35, -0.2]} rotation={[0.8, 0.2, 0.4]}>
        <torusKnotGeometry args={[0.32, 0.1, 64, 16, 2, 3]} />
        <meshPhysicalMaterial
          color="#2A1238"
          metalness={0.45}
          roughness={0.12}
          clearcoat={1}
          iridescence={0.95}
          emissive="#C084FC"
          emissiveIntensity={0.32}
        />
      </mesh>

      {/* Bottom-Right Chrome-Cyan Prism */}
      <mesh ref={bottomRightRef} position={[3.7, -1.45, -0.3]} rotation={[0.3, 0.7, 0.2]}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial
          color="#121C2D"
          metalness={0.75}
          roughness={0.12}
          clearcoat={1}
          iridescence={0.9}
          emissive="#38BDF8"
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  );
}

function AboutShapesFallback() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[8%] top-[18%] size-20 rounded-full border border-accent-rim/30 bg-accent-rim/10 blur-sm" />
      <div className="absolute right-[9%] top-[20%] size-24 rotate-45 rounded-2xl border border-accent-glow/30 bg-accent-primary/15 blur-sm" />
      <div className="absolute bottom-[18%] left-[10%] size-20 rounded-full border border-accent-glow/30 bg-accent-glow/10 blur-sm" />
      <div className="absolute bottom-[16%] right-[10%] size-20 rotate-12 rounded-2xl border border-accent-rim/30 bg-accent-rim/10 blur-sm" />
    </div>
  );
}

/**
 * Single shared WebGL background layer for the ABOUT ME floating primitives.
 * Automatically pauses off-screen via IntersectionObserver.
 */
export default function AboutFloatingShapes() {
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
      { rootMargin: "140px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden md:block"
    >
      <WebGLErrorBoundary fallback={<AboutShapesFallback />}>
        <Suspense fallback={<AboutShapesFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={isInView && !reduceMotion ? "always" : "demand"}
            camera={{ position: [0, 0, 6.4], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.65} />
            <directionalLight position={[4, 6, 4]} intensity={2.2} color="#FFFFFF" />
            <pointLight position={[-4, 2, 3]} intensity={16} color="#38BDF8" />
            <pointLight position={[4, -2, 3]} intensity={18} color="#C084FC" />
            <FloatingAccentsScene reduceMotion={reduceMotion} />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
