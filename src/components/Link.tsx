import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { useReducedMotion } from '../hooks/useReducedMotion'

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href?: string
  disabled?: boolean
  children: ReactNode
}

/**
 * Primitive de lien unique pour tout le site :
 * - href absent ou disabled → span non interactif (ex. CTA réservation sans lien réel)
 * - http(s) → lien externe, target="_blank" rel="noopener"
 * - tel:/mailto: → lien direct, sans target
 * - "/chemin#ancre" sur la page courante → scroll doux + focus déplacé (a11y)
 * - "/chemin#ancre" sur une autre route → navigation react-router, l'ancre est résolue par Home
 * - "/chemin" simple → route interne (pages légales)
 */
export function Link({ href, disabled, children, className, title, ...rest }: LinkProps) {
  const reducedMotion = useReducedMotion()
  const location = useLocation()

  if (disabled || !href) {
    return (
      <span className={className} aria-disabled="true" title={title}>
        {children}
      </span>
    )
  }

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={className} title={title} target="_blank" rel="noopener" {...rest}>
        {children}
      </a>
    )
  }

  if (href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a href={href} className={className} title={title} {...rest}>
        {children}
      </a>
    )
  }

  const hashIndex = href.indexOf('#')

  if (hashIndex !== -1) {
    const path = href.slice(0, hashIndex) || '/'
    const hash = href.slice(hashIndex + 1)
    const isSamePage = path === location.pathname

    if (isSamePage) {
      function handleClick(event: MouseEvent<HTMLAnchorElement>) {
        const targetEl = document.getElementById(hash)
        if (!targetEl) return
        event.preventDefault()
        targetEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
        targetEl.setAttribute('tabindex', '-1')
        targetEl.focus({ preventScroll: true })
      }

      return (
        <a href={href} className={className} title={title} onClick={handleClick} {...rest}>
          {children}
        </a>
      )
    }

    return (
      <RouterLink to={href} className={className} title={title}>
        {children}
      </RouterLink>
    )
  }

  return (
    <RouterLink to={href} className={className} title={title}>
      {children}
    </RouterLink>
  )
}
