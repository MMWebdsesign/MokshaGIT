import { CalendarCheck2, Mail, Phone } from 'lucide-react'

function ReservationSection() {
  return (
    <section id="reservierung" className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24" aria-label="Reservierung">
      <div className="rounded-[34px] border border-brand-line bg-brand-graphite px-6 py-12 text-brand-cream shadow-soft md:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.35fr,1fr] lg:items-end">
          <div className="space-y-5">
            <p className="mb-3 inline-flex rounded-full border border-brand-gold/80 bg-brand-gold px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#120e08]">
              Reservierung
            </p>
            <h2 className="font-display text-3xl md:text-5xl">Sichern Sie sich Ihren Tisch für einen besonderen Abend</h2>
            <p className="max-w-2xl text-brand-cream/80 md:text-lg">
              Reservieren Sie bequem online oder telefonisch. Für Familienfeiern und Events beraten wir Sie gerne persönlich.
            </p>
            <a
              href="tel:+4977203048030"
              className="inline-flex rounded-full bg-brand-gold px-8 py-3 text-sm font-semibold text-[#120e08] transition hover:bg-brand-copper"
            >
              Tisch reservieren
            </a>
          </div>

          <div className="grid gap-4 rounded-3xl border border-brand-line bg-brand-charcoal/60 p-6">
            <p className="inline-flex items-center gap-3 text-sm text-brand-cream/90">
              <Phone size={16} className="text-brand-gold" /> +49 7720 3048030
            </p>
            <p className="inline-flex items-center gap-3 text-sm text-brand-cream/90">
              <Mail size={16} className="text-brand-gold" /> moksha.blackforest@gmail.com
            </p>
            <p className="inline-flex items-center gap-3 text-sm text-brand-cream/90">
              <CalendarCheck2 size={16} className="text-brand-gold" /> Online und telefonisch erreichbar
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ReservationSection
