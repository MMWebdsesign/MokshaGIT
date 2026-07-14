function CocktailSection() {
  return (
    <section id="cocktailbar" className="relative isolate overflow-hidden py-24" aria-label="Cocktailbar">
      <img
        src="https://cdn.website.dish.co/media/89/4a/8280266/Drinks-PNG.jpg"
        alt="Cocktailbar mit stimmungsvoller Beleuchtung"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-brand-graphite/85" />
      <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(193,154,107,0.28)_0%,rgba(26,26,26,0.85)_42%,rgba(26,26,26,0.95)_100%)]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl space-y-6 animate-fade-up">
          <p className="mb-3 inline-flex rounded-full border border-brand-gold/80 bg-brand-gold px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#120e08]">
            Cocktailbar
          </p>
          <h2 className="font-display text-3xl text-brand-cream md:text-5xl">
            Klassische Cocktails, kreative Eigenkreationen und ausgewählte Spirituosen.
          </h2>
          <p className="text-brand-cream/85 md:text-lg">
            Perfekt abgestimmt auf unsere Küche und ideal für einen entspannten Abend mit Stil.
          </p>
          <a
            href="#kontakt"
            className="inline-flex rounded-full border border-brand-gold px-7 py-3 text-sm font-semibold text-brand-gold transition hover:bg-brand-gold hover:text-[#120e08]"
          >
            Cocktailkarte entdecken
          </a>
        </div>
      </div>
    </section>
  )
}

export default CocktailSection
