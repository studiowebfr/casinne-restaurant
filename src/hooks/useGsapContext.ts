import { useLayoutEffect, useRef, type RefObject, type DependencyList } from 'react'
import gsap from 'gsap'

/**
 * Encapsule gsap.context() : le scope DOM est le conteneur retourné, tous les tweens/
 * ScrollTrigger créés dans `setup` sont automatiquement révertis au démontage ou au
 * changement des `deps` — condition posée par le brief pour éviter toute fuite mémoire.
 * L'import et l'enregistrement de ScrollTrigger restent à la charge de chaque section
 * (chargement différé sous la ligne de flottaison, cf. §9 du brief).
 */
export function useGsapContext<T extends HTMLElement>(
  setup: () => void,
  deps: DependencyList = [],
): RefObject<T> {
  const scope = useRef<T>(null)

  useLayoutEffect(() => {
    // gsap.context() runs `setup` synchronously to auto-track every tween/ScrollTrigger
    // it creates — no need to hand `setup` a reference to the context being constructed.
    const ctx = gsap.context(setup, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
