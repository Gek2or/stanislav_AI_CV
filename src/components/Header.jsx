import { useState } from 'react'
import { MapPin, Menu, X } from 'lucide-react'
import { languages, sharedProfile } from '../data/content'

export default function Header({ lang, setLang, t }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    ['#projects', t.nav.projects],
    ['#capabilities', t.nav.capabilities],
    ['#background', t.nav.background],
    ['#contact', t.nav.contact],
  ]

  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <a href="#top" className="brandLink">
          <span className="brandMark" aria-hidden="true">
            {sharedProfile.initials}
          </span>
          <span className="brandText">
            <strong>{sharedProfile.name}</strong>
            <small>{t.header.subtitle}</small>
          </span>
        </a>

        <nav className="headerNav" aria-label={t.nav.projects}>
          {navItems.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="headerTools">
          <div className="langGroup" role="group" aria-label={t.header.langLabel}>
            {languages.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`langBtn ${lang === item.id ? 'active' : ''}`}
                onClick={() => setLang(item.id)}
                aria-pressed={lang === item.id}
                title={item.name}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="menuButton"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.header.menuClose : t.header.menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav-drawer" className={`mobileDrawer ${menuOpen ? 'open' : ''}`}>
        <nav className="mobileNavList" aria-label="Mobile navigation">
          {navItems.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="mobileMetaLoc">
          <MapPin size={15} aria-hidden="true" />
          <span>{t.header.location}</span>
        </div>
      </div>
    </header>
  )
}
