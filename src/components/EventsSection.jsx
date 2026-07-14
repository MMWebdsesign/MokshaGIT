import { events } from '../data/content'

function EventsSection() {
  return (
    <section id="events" className="bg-brand-warm py-20 lg:py-24" aria-label="Events">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10">
          <p className="section-label">Events</p>
          <h2 className="font-display text-3xl text-brand-graphite md:text-4xl">Saisonale Events im Moksha</h2>
        </div>

        <div className="reveal-stagger grid gap-6 md:grid-cols-2">
          {events.map((event, index) => (
            <article
              key={event.title}
              className="reveal-item rounded-3xl border border-brand-line bg-[linear-gradient(160deg,#fff_0%,#f6efe2_100%)] p-6 shadow-card"
              style={{ '--delay': `${index * 100}ms` }}
            >
              <p className="mb-3 inline-flex rounded-full border border-brand-gold/35 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-copper">
                Event
              </p>
              <h3 className="font-display text-2xl text-brand-graphite">{event.title}</h3>
              <ul className="mt-4 space-y-2 border-l border-brand-gold/35 pl-4 text-sm text-brand-ink/85">
                {event.details.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
