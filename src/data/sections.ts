export interface NavItem {
  id: string
  label: string
  href: string
}

/**
 * Navigation principale — desktop et menu mobile. Cible les ancres des sections de Home.
 * « La carte » a été ajoutée après la construction initiale, à la demande explicite de
 * l'utilisateur une fois la page carte officielle identifiée (voir docs/SOURCES.md) — les
 * cinq autres libellés restent ceux imposés au mot près par le brief.
 */
export const navItems: NavItem[] = [
  { id: 'maison', label: 'La maison', href: '/#intro' },
  { id: 'cuisine', label: 'La cuisine', href: '/#cuisine' },
  { id: 'carte', label: 'La carte', href: '/#carte' },
  { id: 'cave', label: 'La cave', href: '/#cave' },
  { id: 'comptoir', label: 'Le comptoir', href: '/#comptoir' },
  { id: 'contact', label: 'Contact', href: '/#reservation' },
]
