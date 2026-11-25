"use client";

import {
  Suspense,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap-config";
import { LENIS_CONFIG } from "@/lib/motion-presets";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => {
    mediaQuery.removeEventListener("change", onStoreChange);
  };
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * Binds Lenis scroll ticks directly to GSAP ScrollTrigger.update.
 */
function LenisScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });

  return null;
}

/**
 * Isolated route watcher wrapped in Suspense so usePathname never blocks
 * Next.js Cache Components prerendering on dynamic segments.
 */
function RouteScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  const previousPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (previousPathnameRef.current === null) {
      previousPathnameRef.current = pathname;
      return;
    }

    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;

      const targetHash = window.location.hash;

      if (targetHash) {
        let attempts = 0;
        const scrollToHashTarget = () => {
          const targetElement = document.querySelector<HTMLElement>(targetHash);
          if (targetElement) {
            if (lenis) {
              lenis.scrollTo(targetElement, {
                offset: -64,
                immediate: true,
                force: true,
              });
            } else {
              targetElement.scrollIntoView({ behavior: "auto", block: "start" });
            }
            ScrollTrigger.refresh();
            return;
          }

          attempts += 1;
          if (attempts < 12) {
            requestAnimationFrame(scrollToHashTarget);
          }
        };

        requestAnimationFrame(scrollToHashTarget);
        return;
      }

      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }

      requestAnimationFrame(() => {
        const mainElement = document.getElementById("main-content");
        if (mainElement) {
          mainElement.focus({ preventScroll: true });
        }
        ScrollTrigger.refresh();
      });
    }
  }, [pathname, lenis]);

  return null;
}

/**
 * Synchronizes Lenis smooth scrolling with GSAP ScrollTrigger via gsap.ticker
 * and falls back to native scroll automatically under prefers-reduced-motion.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<LenisRef>(null);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    registerGsapPlugins();

    const mm = gsap.matchMedia();

    mm.add(
      {
        allowMotion: "(prefers-reduced-motion: no-preference)",
        isReduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const allowMotion = context.conditions?.allowMotion ?? true;

        if (!allowMotion) {
          ScrollTrigger.refresh();
          return;
        }

        const update = (time: number) => {
          lenisRef.current?.lenis?.raf(time * 1000);
        };

        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);

        const handleLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", handleLoad);

        return () => {
          gsap.ticker.remove(update);
          window.removeEventListener("load", handleLoad);
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  if (reduceMotion) {
    return (
      <>
        <Suspense fallback={null}>
          <RouteScrollReset />
        </Suspense>
        {children}
      </>
    );
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        ...LENIS_CONFIG,
        autoRaf: false,
      }}
    >
      <LenisScrollTriggerSync />
      <Suspense fallback={null}>
        <RouteScrollReset />
      </Suspense>
      {children}
    </ReactLenis>
  );
}
