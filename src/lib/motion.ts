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
  /** Reveal begins when the element's top reaches 93% of the viewport height. */
  start: .93,
  /** Reveal is complete when the element's top reaches 60% of the viewport height. */
  end: .6,
  /** Each stagger step shifts the range by this fraction of the viewport height. */
  stagger: .035,
  /** Initial state for content groups. Headings use a lighter variant. */
  group: { opacity: .32, lift: 34, blur: 8 },
  heading: { opacity: .4, lift: 26, blur: 6 },
  /** Per-frame smoothing factor (0–1). Higher follows the scroll more tightly. */
  smoothing: .2,
} as const;

/** Damped pointer depth for the homepage hero, in pixels at the viewport edge. */
export const heroDepth = {
  smoothing: .075,
  layers: { light: 6, name: 9, symbols: 18, portrait: 7, accents: 14 },
} as const;

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
