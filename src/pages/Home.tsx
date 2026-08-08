import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../sections/Hero/Hero'
import { Intro } from '../sections/Intro/Intro'
import { Cuisine } from '../sections/Cuisine/Cuisine'
import { Produit } from '../sections/Produit/Produit'
import { TeteAuPied } from '../sections/TeteAuPied/TeteAuPied'
import { Vegetal } from '../sections/Vegetal/Vegetal'
import { Influences } from '../sections/Influences/Influences'
import { Menu } from '../sections/Menu/Menu'
import { Cave } from '../sections/Cave/Cave'
import { Comptoir } from '../sections/Comptoir/Comptoir'
import { Experience } from '../sections/Experience/Experience'
import { Location } from '../sections/Location/Location'
import { Reservation } from '../sections/Reservation/Reservation'

export function Home() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    requestAnimationFrame(() => {
      target.scrollIntoView({ block: 'start' })
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    })
  }, [location.hash])

  return (
    <>
      <Hero />
      <Intro />
      <Cuisine />
      <Produit />
      <TeteAuPied />
      <Vegetal />
      <Influences />
      <Menu />
      <Cave />
      <Comptoir />
      <Experience />
      <Location />
      <Reservation />
    </>
  )
}
