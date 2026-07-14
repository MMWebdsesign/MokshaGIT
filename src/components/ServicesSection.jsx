import { paymentOptions, services } from '../data/content'

function ServicesSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24" aria-label="Services und Zahlungsmöglichkeiten">
      <div className="grid gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-brand-line bg-white p-7 shadow-card">
          <p className="section-label">Our services</p>
          <h2 className="font-display text-3xl text-brand-graphite">Services vor Ort</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {services.map((service) => (
              <li key={service} className="rounded-full border border-brand-line bg-brand-cream px-3 py-1 text-xs text-brand-ink/85">
                {service}
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-brand-line bg-white p-7 shadow-card">
          <p className="section-label">Payment options</p>
          <h2 className="font-display text-3xl text-brand-graphite">Zahlungsmöglichkeiten</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {paymentOptions.map((option) => (
              <li key={option} className="rounded-full border border-brand-line bg-brand-cream px-3 py-1 text-xs text-brand-ink/85">
                {option}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default ServicesSection
