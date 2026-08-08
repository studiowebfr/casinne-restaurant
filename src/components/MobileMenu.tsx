import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { navItems } from '../data/sections'
import { Link } from './Link'
import './MobileMenu.css'

export interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

/**
 * Menu plein écran mobile : focus trap, fermeture à Échap, scroll body verrouillé,
 * retour du focus au déclencheur à la fermeture (§6/§11 du brief).
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const focusable = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused.current?.focus()
    }
  }, [open, onClose])

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      className={`mobile-menu${open ? ' mobile-menu--open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navigation"
      aria-hidden={!open}
    >
      <button ref={closeButtonRef} type="button" className="mobile-menu__close" onClick={onClose}>
        <X aria-hidden="true" size={28} />
        <span className="visually-hidden">Fermer le menu</span>
      </button>

      <ul className="mobile-menu__list">
        {navItems.map((item, index) => (
          <li
            key={item.id}
            className="mobile-menu__item"
            style={{ transitionDelay: open ? `${100 + index * 45}ms` : '0ms' }}
          >
            <Link href={item.href} className="mobile-menu__link" onClick={onClose}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
