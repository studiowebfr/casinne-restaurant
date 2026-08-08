import { navItems } from '../data/sections'
import { Link } from './Link'
import './Nav.css'

export function Nav() {
  return (
    <nav className="nav" aria-label="Navigation principale">
      <ul className="nav__list">
        {navItems.map((item) => (
          <li key={item.id}>
            <Link href={item.href} className="nav__link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
