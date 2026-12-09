import type { Transition } from "framer-motion";

/**
 * EasyUI Motion Design Tokens
 * Philosophy: Soft + physical + immediate + controlled
 *
 * Tuning philosophy (Apple HIG-inspired):
 *  - Critical-damping ratio around 0.85-1.0 for buttery, never-bouncy motion.
 *  - Stiffness chosen so the spring reaches ~95% of the target in 350-450ms.
 *  - Mass kept low (0.4-0.8) so motion feels light and immediate.
 *  - Stagger and duration for choreographed reveals.
 */

export const motionTransitions = {
  // Snappy ease for fast property transitions
  easeFast: {
    duration: 0.2,
    ease: [0.2, 0, 0, 1],
  } as Transition,

  // Subtle ease for standard property transitions (color, opacity)
  // Custom cubic-bezier similar to Apple's "emphasized" curve.
  easeSoft: {
    duration: 0.32,
    ease: [0.22, 1, 0.36, 1],
  } as Transition,
  // Gentle fluid transitions (for tabs, smooth accordion, dialog fades)
  // ~400ms to settle, near-critical damping — no overshoot, no oscillation.
  springGentle: {
    damping: 26,
    mass: 0.9,
    stiffness: 170,
    type: "spring",
  } as Transition,

  // Morphing shared layout (for layoutId dialogs, expanding search, tabs background)
  // Tuned to feel continuous — long settle, no overshoot, like a fluid surface.
  springMorph: {
    damping: 32,
    mass: 1.0,
    stiffness: 220,
    type: "spring",
  } as Transition,

  // Responsive bounce physics (for magnetic pull return, toasts stack)
  // Slightly underdamped for that tiny satisfying overshoot.
  springResponsive: {
    damping: 24,
    mass: 0.7,
    stiffness: 320,
    type: "spring",
  } as Transition,

  // Smooth standard motion
  // Slightly underdamped (~0.85) for the slightest organic feel on cards.
  springSmooth: {
    damping: 28,
    mass: 0.85,
    stiffness: 200,
    type: "spring",
  } as Transition,

  // Snappy responsive feedback (for buttons, hover indicators, dock icons)
  // High stiffness, low mass — settles in ~200ms with a subtle settle.
  springSnappy: {
    damping: 30,
    mass: 0.5,
    stiffness: 380,
    type: "spring",
  } as Transition,

  // Soft spring for natural-feeling follow / smoothing
  // (used as a default in useSpring when the caller didn't specify)
  springSoft: {
    damping: 22,
    mass: 0.9,
    stiffness: 150,
    type: "spring",
  } as Transition,
};
