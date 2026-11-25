/**
 * Shared executive motion presets, timings, and easing curves.
 * Strictly avoids bouncy/elastic overshoots and limits motion to GPU-composited properties.
 */

export const EASE_TUPLE = [0.22, 1, 0.36, 1] as const;
export const EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)" as const;

export const GSAP_EASE = {
  executive: "power3.out",
  expo: "expo.out",
  scrub: "none",
} as const;

export const MOTION_DURATION = {
  micro: 0.22,
  interactive: 0.4,
  reveal: 0.78,
  sheet: 0.95,
} as const;

export const MOTION_STAGGER = {
  word: 0.045,
  line: 0.09,
  card: 0.075,
} as const;

export const SCROLL_TRIGGER_DEFAULTS = {
  revealStart: "top 84%",
  scrubSmooth: 1,
} as const;

export const LENIS_CONFIG = {
  lerp: 0.085,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.5,
  anchors: true,
} as const;

export const MOTION_TRANSITION = {
  interactive: {
    duration: MOTION_DURATION.interactive,
    ease: EASE_TUPLE,
  },
  reveal: {
    duration: MOTION_DURATION.reveal,
    ease: EASE_TUPLE,
  },
} as const;
