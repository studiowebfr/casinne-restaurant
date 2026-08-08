import './Grain.css'

/**
 * Texture de grain statique (pas d'animation, donc non concernée par prefers-reduced-motion).
 * Présente sur desktop et mobile avec une opacité réduite sur mobile (§8, tableau de répartition).
 */
export function Grain() {
  return (
    <svg className="grain" aria-hidden="true" focusable="false">
      <filter id="grain-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-noise)" />
    </svg>
  )
}
