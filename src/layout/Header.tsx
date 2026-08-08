import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Nav } from '../components/Nav'
import { MobileMenu } from '../components/MobileMenu'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { restaurant } from '../data/restaurant'
import './Header.css'

const HEADER_HEIGHT = 80

/**
 * Header collant : se compacte au scroll, et bascule de contraste quand il chevauche une
 * section marquée data-header-contrast="dark" (ex. Cave) — cf. §6 « Navigation » du brief.
 * Le fond transparent + texte clair n'a de sens qu'au-dessus du Hero (Home, tout en haut) :
 * ailleurs (pages légales, ou Home dès qu'on quitte le Hero) le header reste toujours compact.
 */
export function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [onDark, setOnDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const darkStateRef = useRef(new Map<Element, boolean>())
  const compact = scrolled || !isHome

  useEffect(() => {
    if (!isHome) return
    function handleScroll() {
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  useEffect(() => {
    const darkSections = document.querySelectorAll('[data-header-contrast="dark"]')
    if (darkSections.length === 0) return

    const map = darkStateRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => map.set(entry.target, entry.isIntersecting))
        setOnDark(Array.from(map.values()).some(Boolean))
      },
      {
        rootMargin: `-${HEADER_HEIGHT}px 0px -${Math.max(window.innerHeight - HEADER_HEIGHT - 2, 0)}px 0px`,
        threshold: 0,
      },
    )

    darkSections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Aller au contenu
      </a>

      <header
        className={[
          'header',
          compact && 'header--compact',
          onDark && 'header--on-dark',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="header__inner container">
          <Link href="/#hero" className="header__logo font-display">
            {restaurant.enseigne}
          </Link>

          <div className="header__nav-desktop">
            <Nav />
          </div>

          <div className="header__actions">
            <Button
              href={restaurant.reservationUrl}
              variant="secondary"
              className="header__reserve"
            >
              Réserver
            </Button>
            <button
              type="button"
              className="header__menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu aria-hidden="true" />
              <span className="visually-hidden">Ouvrir le menu</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
