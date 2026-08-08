import { restaurant, type CarteItem } from '../../data/restaurant'
import { Reveal } from '../../components/Reveal'
import './Menu.css'

function priceLabel(item: CarteItem): string {
  const parts: string[] = []
  if (item.prix) parts.push(item.prix)
  if (item.prixVerre) parts.push(`${item.prixVerre} verre`)
  if (item.prixBouteille) parts.push(`${item.prixBouteille} bouteille`)
  return parts.join(' · ')
}

function MenuRow({ item }: { item: CarteItem }) {
  return (
    <li className="menu-row">
      <div className="menu-row__label">
        <span className="menu-row__nom">{item.nom}</span>
        {item.label && <span className="menu-row__badge">{item.label}</span>}
        {item.detail && <span className="menu-row__detail">{item.detail}</span>}
      </div>
      <span className="menu-row__leader" aria-hidden="true" />
      <span className="menu-row__prix">{priceLabel(item)}</span>
    </li>
  )
}

function MenuCategory({ title, items }: { title: string; items: CarteItem[] }) {
  if (items.length === 0) return null
  return (
    <div className="menu-category">
      <h3 className="menu-category__title font-display">{title}</h3>
      <ul className="menu-category__list">
        {items.map((item) => (
          <MenuRow key={item.nom} item={item} />
        ))}
      </ul>
    </div>
  )
}

/**
 * Section ajoutée après la construction initiale, à la demande de l'utilisateur, une fois
 * la page carte officielle identifiée et sourcée (voir docs/SOURCES.md). Plats, vins, bières
 * et cocktails sont repris tels que publiés — aucun prix ni intitulé n'est inventé.
 */
export function Menu() {
  const { carte } = restaurant

  return (
    <section id="carte" className="section menu">
      <div className="container">
        <Reveal>
          <p className="eyebrow">La carte</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="menu__title font-display">Le menu du moment.</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="menu__note">{carte.miseAJour}</p>
        </Reveal>

        <div className="menu__columns">
          <Reveal delay={0.15} className="menu__column">
            <MenuCategory title="Entrées" items={carte.entrees} />
            <MenuCategory title="Plats" items={carte.plats} />
            <MenuCategory title="Fromages" items={carte.fromages} />
            <MenuCategory title="Desserts" items={carte.desserts} />
          </Reveal>

          <Reveal delay={0.25} className="menu__column">
            <MenuCategory title="Vins rouges" items={carte.vinsRouges} />
            <MenuCategory title="Vins blancs" items={carte.vinsBlancs} />
            <MenuCategory title="Bières" items={carte.bieres} />
            <MenuCategory title="Cocktails" items={carte.cocktails} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
