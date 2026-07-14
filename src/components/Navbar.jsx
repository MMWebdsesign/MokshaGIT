import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { menuLinks, navLinks } from '../data/content'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const desktopLinks = navLinks.filter(
    (link) => link.label !== 'Kontakt' && link.label !== 'Reservierung',
  )

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-brand-line bg-brand-graphite/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#startseite" className="group">
          <span className="font-display text-2xl tracking-wide text-brand-cream">Moksha</span>
          <span className="block text-xs uppercase tracking-[0.24em] text-brand-gold/80">Restaurant & Cocktailbar</span>
        </a>

        <nav className="hidden items-center gap-4 2xl:gap-5 xl:flex" aria-label="Hauptnavigation">
          {desktopLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-brand-cream/90 transition hover:text-brand-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={menuLinks.orderFood}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#d9b57e] bg-[linear-gradient(180deg,#e5bf86_0%,#c99654_100%)] px-5 py-2 text-sm font-extrabold uppercase tracking-[0.08em] text-[#120e08] shadow-soft transition hover:-translate-y-0.5 hover:brightness-105"
          >
            Jetzt Essen bestellen
          </a>
          <a
            href="#reservierung"
            className="rounded-full border border-brand-gold px-5 py-2 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-[#120e08]"
          >
            Reservieren
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-brand-line p-2 text-brand-cream transition hover:border-brand-gold xl:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Menü öffnen"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={`border-t border-brand-line bg-brand-graphite transition-all duration-300 xl:hidden ${
          isOpen ? 'max-h-[calc(100vh-72px)] overflow-y-auto opacity-100' : 'max-h-0 overflow-hidden opacity-0'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 md:px-8" aria-label="Mobile Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="flex min-h-11 items-center rounded-xl px-3 text-brand-cream/90 transition hover:bg-brand-charcoal hover:text-brand-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href={menuLinks.orderFood}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            className="mt-3 inline-flex items-center justify-center rounded-full border border-[#d9b57e] bg-[linear-gradient(180deg,#e5bf86_0%,#c99654_100%)] px-5 py-2 text-sm font-extrabold uppercase tracking-[0.08em] text-[#120e08] shadow-soft transition hover:brightness-105"
          >
            Jetzt Essen bestellen
          </a>
          <a
            href="#reservierung"
            onClick={closeMenu}
            className="inline-flex items-center justify-center rounded-full border border-brand-gold px-5 py-2 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-[#120e08]"
          >
            Tisch reservieren
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
