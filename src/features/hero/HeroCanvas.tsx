"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { WebGLErrorBoundary } from "@/components/atoms/WebGLErrorBoundary";
import { HeroCanvasFallback } from "@/features/hero/HeroCanvasFallback";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

interface PointerTarget {
  x: number;
  y: number;
}

interface CoreSculptureProps {
  pointerTargetRef: React.RefObject<PointerTarget>;
  reduceMotion: boolean;
}

/**
 * Sculpted iridescent torus-knot centerpiece + dual orbital rings.
 * All ref mutations happen strictly inside useFrame for React Compiler compliance.
 */
function CoreSculpture({ pointerTargetRef, reduceMotion }: CoreSculptureProps) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const smoothPointerRef = useRef<PointerTarget>({ x: 0.24, y: -0.1 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const core = coreGroupRef.current;
    const outerRing = outerRingRef.current;
    const innerRing = innerRingRef.current;

    if (!core || !outerRing || !innerRing) {
      return;
    }

    if (reduceMotion) {
      core.rotation.set(-0.18, 0.42, 0.08);
      outerRing.rotation.set(Math.PI * 0.34, 0.15, -0.3);
      innerRing.rotation.set(-Math.PI * 0.28, -0.2, 0.4);
      return;
    }

    const alpha = 1 - Math.pow(1 - 0.055, dt * 60);
    const target = pointerTargetRef.current;
    smoothPointerRef.current.x += (target.x - smoothPointerRef.current.x) * alpha;
    smoothPointerRef.current.y += (target.y - smoothPointerRef.current.y) * alpha;

    const elapsed = state.clock.elapsedTime;
    core.rotation.y = elapsed * 0.28 + smoothPointerRef.current.x * 0.35;
    core.rotation.x = Math.sin(elapsed * 0.45) * 0.12 - smoothPointerRef.current.y * 0.22;
    core.position.y = Math.sin(elapsed * 0.9) * 0.06;

    outerRing.rotation.z += dt * 0.24;
    innerRing.rotation.z -= dt * 0.18;

    state.camera.position.x = -smoothPointerRef.current.x * 0.34;
    state.camera.position.y = smoothPointerRef.current.y * 0.24;
    state.camera.lookAt(
      state.camera.position.x * 0.35,
      state.camera.position.y * 0.35,
      0
    );
  });

  return (
    <group ref={coreGroupRef}>
      <mesh>
        <torusKnotGeometry args={[0.88, 0.27, 140, 24, 2, 3]} />
        <meshPhysicalMaterial
          color="#161426"
          metalness={0.58}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.06}
          iridescence={1}
          iridescenceIOR={1.42}
          iridescenceThicknessRange={[180, 540]}
          envMapIntensity={1.65}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.42, 2]} />
        <meshPhysicalMaterial
          color="#0B0B14"
          metalness={0.25}
          roughness={0.08}
          iridescence={0.85}
          iridescenceIOR={1.3}
          emissive="#7C3AED"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh ref={outerRingRef} rotation={[Math.PI * 0.34, 0.18, -0.32]}>
        <torusGeometry args={[1.62, 0.014, 16, 120]} />
        <meshStandardMaterial
          color="#C084FC"
          emissive="#7C3AED"
          emissiveIntensity={0.85}
          roughness={0.2}
          metalness={0.85}
        />
      </mesh>

      <mesh ref={innerRingRef} rotation={[-Math.PI * 0.28, -0.22, 0.4]}>
        <torusGeometry args={[1.38, 0.01, 16, 100]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={0.75}
          roughness={0.25}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}

/**
 * Interactive Hero R3F Canvas:
 * - Caps DPR at [1, 1.5] for crisp 60fps rendering.
 * - Automatically switches frameloop to "demand" when off-screen or reduced-motion is enabled.
 */
export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerTargetRef = useRef<PointerTarget>({ x: 0, y: 0 });
  const reduceMotion = useReducedMotionPreference();
  const [isInView, setIsInView] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);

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
      { rootMargin: "120px" }
    );

    observer.observe(node);

    const onVisibilityChange = () => {
      setIsTabActive(!document.hidden);
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || reduceMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTargetRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerTargetRef.current = { x: 0, y: 0 };
  };

  const shouldAnimate = isInView && isTabActive && !reduceMotion;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D iridescent sculptural centerpiece"
      role="img"
      className="relative size-full overflow-hidden rounded-full"
    >
      <WebGLErrorBoundary fallback={<HeroCanvasFallback />}>
        <Suspense fallback={<HeroCanvasFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={shouldAnimate ? "always" : "demand"}
            camera={{ position: [0, 0, 5.2], fov: 36 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            className="size-full"
          >
            <ambientLight intensity={0.4} />
            <directionalLight position={[4, 5, 4]} intensity={2.2} color="#F8FAFC" />
            <pointLight position={[-3.5, 2.2, 3]} intensity={14} color="#7C3AED" />
            <pointLight position={[3.5, -2.5, 2.5]} intensity={11} color="#38BDF8" />

            <Environment resolution={128}>
              <Lightformer
                form="ring"
                intensity={2.4}
                color="#C084FC"
                position={[-3, 3, 2]}
                scale={[4, 4, 1]}
              />
              <Lightformer
                form="rect"
                intensity={2.8}
                color="#38BDF8"
                position={[4, -2, 3]}
                scale={[5, 2, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#FFFFFF"
                position={[0, 4, 1]}
                scale={[6, 2, 1]}
              />
            </Environment>

            <CoreSculpture
              pointerTargetRef={pointerTargetRef}
              reduceMotion={reduceMotion}
            />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
