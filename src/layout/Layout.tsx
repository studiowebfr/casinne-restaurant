import type { ReactNode } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { Cursor } from '../components/Cursor'
import { Grain } from '../components/Grain'
import { useLenis } from '../hooks/useLenis'

export function Layout({ children }: { children: ReactNode }) {
  useLenis()

  return (
    <>
      <Cursor />
      <Grain />
      <Header />
      {/* tabIndex=-1 : cible focusable pour le skip-link, sans entrer dans l'ordre de tabulation normal */}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  )
}
