import { dishes, menuLinks } from '../data/content'

function DishesSection() {
  return (
    <section id="speisekarte" className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24" aria-label="Beliebte Gerichte">
      <div className="mb-10">
        <p className="section-label">Beliebte Gerichte</p>
        <h2 className="font-display text-3xl text-brand-graphite md:text-4xl">Ein Menü, das Lust auf mehr macht</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={menuLinks.orderFood}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-brand-gold px-6 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-[#120e08] shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-copper"
          >
            Order Food
          </a>
          <a
            href={menuLinks.speisekarte}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full border border-brand-graphite bg-brand-graphite px-6 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-cream shadow-card transition hover:-translate-y-0.5 hover:bg-brand-charcoal"
          >
            Speisekarte öffnen
          </a>
          <a
            href={menuLinks.mittagsmenu}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full border border-brand-copper bg-brand-copper px-6 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-white shadow-card transition hover:-translate-y-0.5 hover:bg-[#9c6033]"
          >
            Mittagsmenü
          </a>
        </div>
      </div>

      <div className="reveal-stagger grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {dishes.map((dish, index) => (
          <article
            key={dish.name}
            className="reveal-item overflow-hidden rounded-[26px] border border-brand-line bg-white shadow-card"
            style={{ '--delay': `${index * 90}ms` }}
          >
            <div className="overflow-hidden">
              <img
                src={dish.image}
                alt={dish.name}
                className="h-60 w-full object-cover transition duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="space-y-2 p-6">
              <h3 className="font-display text-2xl text-brand-graphite">{dish.name}</h3>
              <p className="text-sm leading-relaxed text-brand-ink/80">{dish.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DishesSection
