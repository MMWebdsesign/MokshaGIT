import { voucher } from '../data/content'

function VoucherSection() {
  return (
    <section id="gutscheine" className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24" aria-label="Gutscheine">
      <div className="grid gap-7 overflow-hidden rounded-[32px] border border-brand-line bg-white shadow-card lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div className="overflow-hidden">
          <img
            src={voucher.image}
            alt="Online Gutschein"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="space-y-5 p-7 md:p-10">
          <p className="section-label">Gutscheine</p>
          <h2 className="font-display text-3xl text-brand-graphite md:text-4xl">{voucher.title}</h2>
          <p className="text-sm leading-relaxed text-brand-ink/80 md:text-base">{voucher.text}</p>
          <a
            href={voucher.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-brand-gold px-7 py-3 text-sm font-semibold text-[#120e08] transition hover:bg-brand-copper"
          >
            Gutschein online kaufen
          </a>
        </div>
      </div>
    </section>
  )
}

export default VoucherSection
