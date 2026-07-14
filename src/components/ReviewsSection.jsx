import { Star } from 'lucide-react'
import { reviews } from '../data/content'

function ReviewsSection() {
  return (
    <section className="bg-brand-warm py-20 lg:py-24" aria-label="Bewertungen">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10">
          <p className="section-label">Bewertungen</p>
          <h2 className="font-display text-3xl text-brand-graphite md:text-4xl">Was unsere Gäste sagen</h2>
        </div>

        <div className="reveal-stagger grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={`${review.name}-${review.date}`}
              className="reveal-item rounded-3xl border border-brand-line bg-white p-6 shadow-card"
              style={{ '--delay': `${index * 90}ms` }}
            >
              <div className="mb-4 flex items-center gap-1 text-brand-gold" aria-label={`${review.stars} von 5 Sternen`}>
                {Array.from({ length: review.stars }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" />
                ))}
              </div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-brand-graphite">{review.name}</h3>
                <span className="text-xs text-brand-ink/60">{review.date}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-brand-ink/80">{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewsSection
