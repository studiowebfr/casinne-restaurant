import gsap from 'gsap'

/** Reveals ponctuels (non scrubbés) — décélération franche, pas de ease-in-out par défaut. */
export const EASE_REVEAL = 'power3.out'
/** Micro-interactions UI (hover, header). */
export const EASE_UI = 'power2.out'

let scrollTriggerPromise: Promise<typeof import('gsap/ScrollTrigger')> | null = null

/**
 * Charge et enregistre ScrollTrigger une seule fois, à la demande — les sections sous la ligne
 * de flottaison l'importent dynamiquement pour ne pas alourdir le bundle initial (§9 du brief).
 */
export function loadScrollTrigger() {
  if (!scrollTriggerPromise) {
    scrollTriggerPromise = import('gsap/ScrollTrigger').then((mod) => {
      gsap.registerPlugin(mod.ScrollTrigger)
      return mod
    })
  }
  return scrollTriggerPromise
}

export { gsap }
