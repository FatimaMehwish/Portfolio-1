import { useState } from 'react'
import './Header.css'

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className="header">
      <a href="#hero" className="header__logo" onClick={(e) => { e.preventDefault(); scrollTo('hero') }}>
        Portfolio
      </a>
      <button
        className={`header__toggle ${menuOpen ? 'header__toggle--open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
        {navLinks.map((link) => (
          <button
            key={link.id}
            className="header__link"
            onClick={() => scrollTo(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
