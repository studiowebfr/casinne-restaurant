import './Illustration.css'

export type IllustrationVariant =
  | 'hero'
  | 'geste'
  | 'produit'
  | 'etape-1'
  | 'etape-2'
  | 'etape-3'
  | 'vegetal'
  | 'salle'
  | 'verre'
  | 'glace'
  | 'agrume'
  | 'herbe'
  | 'texture'

export interface IllustrationProps {
  variant: IllustrationVariant
  /** Fait varier légèrement teinte/rotation entre plusieurs instances d'une même variante. */
  seed?: number
  width: number
  height: number
  className?: string
  /** true pour les compositions plein cadre (Hero, fonds de section) : remplit son conteneur, quel que soit le ratio. */
  fill?: boolean
}

const OLIVE = '#4b5031'
const OLIVE_VIVE = '#6b7a3d'
const BRUN = '#2b2013'
const LIN = '#ddcbac'
const IVOIRE = '#f3ecde'

function hueShift(base: number, seed: number) {
  return (base + seed * 27) % 360
}

/**
 * Système d'illustrations génératives abstraites — gradients, formes organiques et traits
 * gestuels dans la palette du site. Remplace les photographies qui n'existent pas dans ce
 * dépôt (aucune image n'est fabriquée pour ressembler à une vraie photo de Casinne, cf.
 * conversation du 2026-08-08) : les compositions restent délibérément non figuratives.
 * Purement décoratif — aria-hidden, jamais de faux alt text décrivant une photo absente.
 */
export function Illustration({
  variant,
  seed = 0,
  width,
  height,
  className,
  fill = false,
}: IllustrationProps) {
  const uid = `ill-${variant}-${seed}`
  const rot = (seed * 37) % 40

  return (
    <svg
      className={['illustration', fill ? 'illustration--fill' : '', className]
        .filter(Boolean)
        .join(' ')}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      aria-hidden="true"
      style={fill ? undefined : { aspectRatio: `${width} / ${height}` }}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={IVOIRE} />
          <stop offset="100%" stopColor={LIN} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor={OLIVE_VIVE} stopOpacity="0.35" />
          <stop offset="100%" stopColor={OLIVE_VIVE} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={width} height={height} fill={`url(#${uid}-bg)`} />

      {variant === 'hero' && <HeroScene w={width} h={height} uid={uid} />}
      {variant === 'geste' && <GesteScene w={width} h={height} rot={rot} />}
      {variant === 'produit' && <ProduitScene w={width} h={height} seed={seed} />}
      {variant === 'etape-1' && <EtapeUnScene w={width} h={height} />}
      {variant === 'etape-2' && <EtapeDeuxScene w={width} h={height} />}
      {variant === 'etape-3' && <EtapeTroisScene w={width} h={height} />}
      {variant === 'vegetal' && <VegetalScene w={width} h={height} seed={seed} />}
      {variant === 'salle' && <SalleScene w={width} h={height} uid={uid} />}
      {variant === 'verre' && <VerreScene w={width} h={height} />}
      {variant === 'glace' && <GlaceScene w={width} h={height} />}
      {variant === 'agrume' && <AgrumeScene w={width} h={height} />}
      {variant === 'herbe' && <HerbeScene w={width} h={height} />}
      {variant === 'texture' && <TextureScene w={width} h={height} />}
    </svg>
  )
}

function HeroScene({ w, h, uid }: { w: number; h: number; uid: string }) {
  return (
    <>
      <rect width={w} height={h} fill={`url(#${uid}-glow)`} />
      <ellipse cx={w * 0.28} cy={h * 0.35} rx={w * 0.3} ry={h * 0.22} fill={BRUN} opacity="0.08" />
      <ellipse cx={w * 0.75} cy={h * 0.65} rx={w * 0.26} ry={h * 0.3} fill={OLIVE} opacity="0.12" />
      <path
        d={`M ${w * 0.1} ${h * 0.8} Q ${w * 0.4} ${h * 0.6} ${w * 0.65} ${h * 0.78} T ${w * 0.95} ${h * 0.7}`}
        stroke={BRUN}
        strokeOpacity="0.15"
        strokeWidth={Math.max(2, w * 0.003)}
        fill="none"
        strokeLinecap="round"
      />
      <rect width={w} height={h} fill={BRUN} opacity="0.18" />
    </>
  )
}

function GesteScene({ w, h, rot }: { w: number; h: number; rot: number }) {
  const cx = w / 2
  const cy = h / 2
  return (
    <g transform={`rotate(${rot} ${cx} ${cy})`}>
      <ellipse cx={cx} cy={cy} rx={w * 0.32} ry={h * 0.32} fill={OLIVE} opacity="0.1" />
      <path
        d={`M ${w * 0.22} ${h * 0.68} Q ${w * 0.4} ${h * 0.22} ${w * 0.62} ${h * 0.3} T ${w * 0.82} ${h * 0.62}`}
        stroke={BRUN}
        strokeWidth={Math.max(3, w * 0.02)}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={w * 0.22} cy={h * 0.68} r={Math.max(3, w * 0.012)} fill={OLIVE_VIVE} />
    </g>
  )
}

function ProduitScene({ w, h, seed }: { w: number; h: number; seed: number }) {
  const hue = hueShift(70, seed)
  return (
    <>
      <ellipse
        cx={w * 0.4}
        cy={h * 0.4}
        rx={w * 0.38}
        ry={h * 0.3}
        fill={`hsl(${hue} 22% 45%)`}
        opacity="0.22"
      />
      <ellipse cx={w * 0.65} cy={h * 0.68} rx={w * 0.3} ry={h * 0.24} fill={BRUN} opacity="0.14" />
      <circle cx={w * 0.3} cy={h * 0.72} r={w * 0.08} fill={OLIVE_VIVE} opacity="0.3" />
    </>
  )
}

function EtapeUnScene({ w, h }: { w: number; h: number }) {
  return (
    <g>
      <circle cx={w * 0.5} cy={h * 0.5} r={w * 0.06} fill={OLIVE} opacity="0.4" />
      <path
        d={`M ${w * 0.3} ${h * 0.55} L ${w * 0.7} ${h * 0.45}`}
        stroke={BRUN}
        strokeWidth={Math.max(2, w * 0.01)}
        strokeLinecap="round"
        opacity="0.4"
      />
    </g>
  )
}

function EtapeDeuxScene({ w, h }: { w: number; h: number }) {
  return (
    <g>
      <path
        d={`M ${w * 0.2} ${h * 0.6} Q ${w * 0.5} ${h * 0.3} ${w * 0.8} ${h * 0.55}`}
        stroke={BRUN}
        strokeWidth={Math.max(2, w * 0.012)}
        fill="none"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx={w * 0.35} cy={h * 0.45} r={w * 0.04} fill={OLIVE_VIVE} opacity="0.5" />
      <circle cx={w * 0.62} cy={h * 0.42} r={w * 0.03} fill={OLIVE} opacity="0.5" />
    </g>
  )
}

function EtapeTroisScene({ w, h }: { w: number; h: number }) {
  const cx = w / 2
  const cy = h / 2
  return (
    <g>
      <circle cx={cx} cy={cy} r={w * 0.34} fill="none" stroke={BRUN} strokeOpacity="0.25" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={w * 0.14} fill={OLIVE} opacity="0.45" />
      <circle cx={cx + w * 0.16} cy={cy - h * 0.1} r={w * 0.045} fill={OLIVE_VIVE} opacity="0.6" />
      <circle cx={cx - w * 0.14} cy={cy + h * 0.12} r={w * 0.03} fill={BRUN} opacity="0.4" />
    </g>
  )
}

function VegetalScene({ w, h, seed }: { w: number; h: number; seed: number }) {
  const hue = hueShift(85, seed)
  return (
    <>
      <path
        d={`M ${w * 0.5} ${h * 0.1} C ${w * 0.75} ${h * 0.25}, ${w * 0.78} ${h * 0.6}, ${w * 0.5} ${h * 0.85} C ${w * 0.22} ${h * 0.6}, ${w * 0.25} ${h * 0.25}, ${w * 0.5} ${h * 0.1} Z`}
        fill={`hsl(${hue} 25% 32%)`}
        opacity="0.28"
      />
      <path
        d={`M ${w * 0.5} ${h * 0.15} L ${w * 0.5} ${h * 0.8}`}
        stroke={OLIVE}
        strokeWidth={Math.max(1.5, w * 0.006)}
        opacity="0.4"
      />
    </>
  )
}

function SalleScene({ w, h, uid }: { w: number; h: number; uid: string }) {
  return (
    <>
      <rect width={w} height={h} fill={`url(#${uid}-glow)`} />
      <ellipse cx={w * 0.5} cy={h * 0.55} rx={w * 0.55} ry={h * 0.35} fill={BRUN} opacity="0.12" />
      <rect width={w} height={h} fill={BRUN} opacity="0.22" />
    </>
  )
}

function VerreScene({ w, h }: { w: number; h: number }) {
  const top = w * 0.28
  const bottom = w * 0.5
  return (
    <path
      d={`M ${w / 2 - top} ${h * 0.12} L ${w / 2 + top} ${h * 0.12} L ${w / 2 + bottom} ${h * 0.85} L ${w / 2 - bottom} ${h * 0.85} Z`}
      fill="none"
      stroke={BRUN}
      strokeWidth={Math.max(2, w * 0.02)}
      opacity="0.55"
    />
  )
}

function GlaceScene({ w, h }: { w: number; h: number }) {
  return (
    <g fill={IVOIRE} stroke={BRUN} strokeOpacity="0.3" strokeWidth={Math.max(1, w * 0.008)}>
      <rect x={w * 0.2} y={h * 0.3} width={w * 0.28} height={w * 0.28} rx={w * 0.04} opacity="0.85" />
      <rect x={w * 0.48} y={h * 0.48} width={w * 0.3} height={w * 0.3} rx={w * 0.04} opacity="0.85" />
    </g>
  )
}

function AgrumeScene({ w, h }: { w: number; h: number }) {
  const cx = w / 2
  const cy = h / 2
  const r = w * 0.36
  const spokes = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4)
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={OLIVE_VIVE} opacity="0.22" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={BRUN} strokeOpacity="0.4" strokeWidth={2} />
      {spokes.map((a, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy}
          x2={cx + Math.cos(a) * r * 0.85}
          y2={cy + Math.sin(a) * r * 0.85}
          stroke={BRUN}
          strokeOpacity="0.3"
          strokeWidth={1.5}
        />
      ))}
    </g>
  )
}

function HerbeScene({ w, h }: { w: number; h: number }) {
  const blades = [0, 1, 2].map((i) => {
    const x = w * (0.3 + i * 0.2)
    return `M ${x} ${h * 0.85} Q ${x + w * 0.05} ${h * 0.4} ${x - w * 0.02} ${h * 0.15}`
  })
  return (
    <g stroke={OLIVE} strokeWidth={Math.max(2, w * 0.02)} fill="none" strokeLinecap="round" opacity="0.6">
      {blades.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  )
}

function TextureScene({ w, h }: { w: number; h: number }) {
  return <ellipse cx={w / 2} cy={h / 2} rx={w * 0.45} ry={h * 0.3} fill={IVOIRE} opacity="0.5" />
}
