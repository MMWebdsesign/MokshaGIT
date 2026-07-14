import { Clock3, Mail, MapPin, Phone } from 'lucide-react'

const openingHours = [
  'Montag: Ruhetag',
  'Dienstag bis Donnerstag: 11:30 - 14:30 Uhr & 17:00 - 22:00 Uhr',
  'Freitag: 11:30 - 14:30 Uhr & 17:00 - 23:00 Uhr',
  'Samstag und Sonntag: Bitte telefonisch anfragen',
]

function ContactSection() {
  return (
    <section id="kontakt" className="mx-auto max-w-7xl px-5 pb-24 md:px-8" aria-label="Kontakt">
      <div className="mb-10">
        <p className="section-label">Kontakt</p>
        <h2 className="font-display text-3xl text-brand-graphite md:text-4xl">Wir freuen uns auf Ihren Besuch</h2>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr,1.3fr]">
        <address className="grid gap-4 rounded-3xl border border-brand-line bg-white p-7 not-italic shadow-card">
          <p className="inline-flex items-start gap-3 text-sm text-brand-ink/85">
            <MapPin size={18} className="mt-0.5 text-brand-copper" />
            Moksha - Indisches Restaurant & Bar, Kronenstraße 24, 78054 Villingen-Schwenningen, Germany
          </p>
          <a href="tel:+4977203048030" className="inline-flex items-center gap-3 text-sm text-brand-ink/85 hover:text-brand-copper">
            <Phone size={18} className="text-brand-copper" /> +49 7720 3048030
          </a>
          <a href="mailto:moksha.blackforest@gmail.com" className="inline-flex items-center gap-3 text-sm text-brand-ink/85 hover:text-brand-copper">
            <Mail size={18} className="text-brand-copper" /> moksha.blackforest@gmail.com
          </a>
          <div className="pt-3">
            <p className="mb-3 inline-flex items-center gap-3 text-sm font-semibold text-brand-graphite">
              <Clock3 size={18} className="text-brand-copper" /> Öffnungszeiten
            </p>
            <ul className="space-y-2 text-sm text-brand-ink/80">
              {openingHours.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </div>
        </address>

        <div className="overflow-hidden rounded-3xl border border-brand-line shadow-card">
          <iframe
            title="Google Maps Standort Moksha"
            src="https://www.google.com/maps?q=Kronenstra%C3%9Fe%2024%2C%2078054%20Villingen-Schwenningen&output=embed"
            loading="lazy"
            className="h-[420px] w-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export default ContactSection
