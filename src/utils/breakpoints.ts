/**
 * Seuil JS pour la logique qui doit connaître la rupture desktop/mobile avant le paint
 * (activation de Lenis, choix des variantes d'animation GSAP).
 * Doit rester synchronisé avec --breakpoint-desktop dans src/styles/tokens.css.
 */
export const DESKTOP_BREAKPOINT = 1024

export function isDesktopViewport(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`).matches
}
