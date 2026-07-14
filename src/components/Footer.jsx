import { Instagram, Facebook, Music2 } from 'lucide-react'
import { navLinks } from '../data/content'

function Footer() {
  return (
    <footer className="border-t border-brand-line bg-brand-graphite text-brand-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl">Moksha</p>
          <p className="mt-2 text-sm text-brand-cream/70">Indisches Restaurant & Cocktailbar</p>
        </div>

        <nav aria-label="Footer Navigation" className="space-y-3 text-sm text-brand-cream/80">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="block hover:text-brand-gold">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="space-y-2 text-sm text-brand-cream/80">
          <p>Kronenstraße 24</p>
          <p>78054 Villingen-Schwenningen</p>
          <p>+49 7720 3048030</p>
          <p>moksha.blackforest@gmail.com</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-brand-gold">Folgen Sie uns</p>
          <div className="flex gap-3">
            <a href="https://www.instagram.com/mokshavs/" target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full border border-brand-line p-2 transition hover:border-brand-gold hover:text-brand-gold">
              <Instagram size={16} />
            </a>
            <a href="https://www.facebook.com/mokshaindian" target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-full border border-brand-line p-2 transition hover:border-brand-gold hover:text-brand-gold">
              <Facebook size={16} />
            </a>
            <a href="#kontakt" aria-label="Kontakt" className="rounded-full border border-brand-line p-2 transition hover:border-brand-gold hover:text-brand-gold">
              <Music2 size={16} />
            </a>
          </div>
          <div className="mt-6 flex gap-5 text-xs text-brand-cream/70">
            <a href="#" className="hover:text-brand-gold">Datenschutz</a>
            <a href="#" className="hover:text-brand-gold">Impressum</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
