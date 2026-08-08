import './PlaceholderImage.css'

export interface PlaceholderImageProps {
  /** Chemin attendu de la future image réelle, ex. "/images/hero/hero-main.jpg" */
  src: string
  /** Alt descriptif réel — c'est lui qui sera repris tel quel par la future <Image> */
  alt: string
  width: number
  height: number
  sizes?: string
  /** Réservé pour parité d'API avec la future <Image> (chargement non lazy, LCP) */
  priority?: boolean
  className?: string
}

/**
 * Bloc de substitution au bon ratio, en attendant la photographie réelle.
 * Accepte exactement les props d'une future <Image> pour que le remplacement se limite à
 * déposer le fichier dans public/images/ et à changer l'import — voir public/images/IMAGES.md.
 */
export function PlaceholderImage({
  src,
  alt,
  width,
  height,
  className,
}: PlaceholderImageProps) {
  const fileName = src.split('/').pop() ?? src

  return (
    <div
      className={['placeholder-image', className].filter(Boolean).join(' ')}
      style={{ aspectRatio: `${width} / ${height}` }}
      role="img"
      aria-label={alt}
    >
      <span className="placeholder-image__label" aria-hidden="true">
        {fileName}
        <br />
        {width}×{height}
      </span>
    </div>
  )
}
