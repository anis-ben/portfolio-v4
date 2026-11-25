import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GSAP_EASE, MOTION_DURATION } from "@/lib/motion-presets";

let pluginsRegistered = false;

/**
 * Registers GSAP core plugins once in client contexts and enforces executive defaults.
 */
export function registerGsapPlugins(): void {
  if (typeof window === "undefined" || pluginsRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({
    ease: GSAP_EASE.executive,
    duration: MOTION_DURATION.reveal,
  });

  pluginsRegistered = true;
}

/**
 * Checks the user's OS/browser reduced-motion preference safely on the client.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
