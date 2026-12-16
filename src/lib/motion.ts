export const cinematic = {
  easing: [0.16, 1, 0.3, 1] as const,
  count: 2200,
} as const;

/**
 * Scroll-linked reveal. Progress follows the element's position in the viewport
 * rather than a timed transition. Values are fractions of the viewport height
 * measured at the element's top edge.
 */
export const scrollReveal = {
  /** Reveal begins when the element's top reaches 98% of the viewport height. */
  start: .98,
  /** Reveal is complete when the element's top reaches 74% of the viewport height, well before the reading area. */
  end: .74,
  /** Each stagger step shifts the range by this fraction of the viewport height. */
  stagger: .035,
  /** Initial state for content groups. Headings use a lighter variant. */
  group: { opacity: .4, lift: 28, blur: 4 },
  heading: { opacity: .45, lift: 22, blur: 3 },
  /** Per-frame smoothing factor (0–1). Higher follows the scroll more tightly. */
  smoothing: .22,
} as const;

/** Touch and low-power devices skip the blur filter, which is the expensive part of a reveal. */
export const liteRevealQuery = "(hover: none), (pointer: coarse)";

/** Damped pointer depth for the homepage hero, in pixels at the viewport edge. */
export const heroDepth = {
  smoothing: .075,
  layers: { light: 6, name: 9, symbols: 18, portrait: 7, accents: 14 },
} as const;

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
