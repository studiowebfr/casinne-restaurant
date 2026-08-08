/** Lecture impérative de la préférence système, utilisable hors du cycle de rendu React (ex. avant de créer un ScrollTrigger). */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
