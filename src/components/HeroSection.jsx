import { menuLinks } from '../data/content'

function HeroSection() {
  return (
    <section id="startseite" className="relative isolate overflow-hidden" aria-label="Hero Bereich">
      <img
        src="https://cdn.website.dish.co/media/84/c2/8280366/Moksha-Restaurant-DSC00638-jpg.jpg"
        alt="Stilvoller Innenbereich des Moksha Restaurants"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-[linear-gradient(98deg,rgba(22,20,18,0.93)_0%,rgba(22,20,18,0.82)_40%,rgba(22,20,18,0.5)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(193,154,107,0.26),transparent_48%)]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-end">
          <div className="max-w-3xl space-y-7 animate-fade-up">
            <p className="inline-flex rounded-full border border-brand-gold/35 bg-brand-graphite/35 px-4 py-1 text-xs uppercase tracking-[0.22em] text-brand-gold">
              Namaskaram im Schwarzwald
            </p>
            <h1 className="font-display text-4xl leading-tight text-brand-cream sm:text-5xl lg:text-6xl">
              Authentische indische Küche im Schwarzwald
            </h1>
            <p className="max-w-2xl text-lg text-brand-cream/85 md:text-xl">
              Traditionelle Rezepte, frische Zutaten und eine einzigartige Kombination aus Restaurant und Cocktailbar.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={menuLinks.orderFood}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#d9b57e] bg-[linear-gradient(180deg,#e5bf86_0%,#c99654_100%)] px-7 py-3 text-sm font-bold tracking-[0.02em] text-[#120e08] shadow-soft transition hover:-translate-y-0.5 hover:brightness-105"
              >
                Jetzt Essen bestellen
              </a>
              <a
                href="#reservierung"
                className="rounded-full bg-brand-gold px-7 py-3 text-sm font-semibold text-[#120e08] shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-copper"
              >
                Tisch reservieren
              </a>
              <a
                href="#speisekarte"
                className="rounded-full border border-brand-cream/50 px-7 py-3 text-sm font-semibold text-brand-cream transition hover:border-brand-gold hover:text-brand-gold"
              >
                Speisekarte ansehen
              </a>
            </div>

            <div className="pt-4">
              <p className="text-xl tracking-wide text-brand-gold">★★★★★ 4,9 Sterne</p>
              <p className="mt-1 text-sm text-brand-cream/80">Mehr als 500 begeisterte Bewertungen</p>
            </div>
          </div>

          <aside className="rounded-[28px] border border-brand-gold/35 bg-brand-charcoal/55 p-6 backdrop-blur-sm">
            <img
              src="https://cdn.website.dish.co/media/73/36/6054558/Moksha-Cafe-Bar-Restaurant-Logo-PNG-format-2-png.jpg"
              alt="Moksha Logo"
              className="mb-4 h-14 w-auto"
              loading="lazy"
            />
            <p className="font-display text-2xl text-brand-cream">Entdecke die Freiheit des Geschmacks</p>
            <p className="mt-3 text-sm leading-relaxed text-brand-cream/80">
              Ob Dinner zu zweit, Familienfeier oder Eventabend: Im Moksha genießen Sie Küche, Atmosphäre und Service auf hohem Niveau.
            </p>
            <a
              href="#events"
              className="mt-6 inline-flex rounded-full border border-brand-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-brand-gold transition hover:bg-brand-gold hover:text-[#120e08]"
            >
              Events ansehen
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
