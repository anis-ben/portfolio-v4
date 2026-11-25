"use client";

import { useLenis } from "lenis/react";
import { useReducedMotionPreference } from "@/lib/use-reduced-motion";

/**
 * Provides unified Lenis smooth scrolling to in-page section anchors
 * with automatic native fallback under prefers-reduced-motion.
 */
export function useAnchorScroll() {
  const lenis = useLenis();
  const reduceMotion = useReducedMotionPreference();

  return (targetHref: string, offset = -64): boolean => {
    const targetId = targetHref.startsWith("/#")
      ? targetHref.slice(2)
      : targetHref.startsWith("#")
        ? targetHref.slice(1)
        : null;

    if (!targetId) {
      return false;
    }

    const element = document.getElementById(targetId);
    if (!element) {
      return false;
    }

    if (lenis && !reduceMotion) {
      lenis.scrollTo(element, { offset, duration: 1.1 });
    } else {
      element.scrollIntoView({ behavior: "auto", block: "start" });
    }

    return true;
  };
}
