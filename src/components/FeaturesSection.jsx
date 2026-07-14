import { Leaf, Martini, Sprout, UtensilsCrossed } from 'lucide-react'
import { features } from '../data/content'

const iconMap = {
  utensils: UtensilsCrossed,
  cocktail: Martini,
  leaf: Leaf,
  sprout: Sprout,
}

function FeaturesSection() {
  return (
    <section className="bg-brand-warm py-20 lg:py-24" aria-label="Besonderheiten">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="section-label">Besonderheiten</p>
            <h2 className="font-display text-3xl text-brand-graphite md:text-4xl">Warum Gäste Moksha lieben</h2>
          </div>
        </div>

        <div className="reveal-stagger grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((item, index) => {
            const Icon = iconMap[item.icon]
            return (
              <article
                key={item.title}
                className="reveal-item rounded-3xl border border-brand-line bg-white p-6 shadow-card transition hover:-translate-y-1"
                style={{ '--delay': `${index * 90}ms` }}
              >
                <span className="mb-5 inline-flex rounded-2xl bg-brand-gold/15 p-3 text-brand-copper">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl text-brand-graphite">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-ink/80">{item.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
