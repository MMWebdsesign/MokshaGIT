function AboutSection() {
  return (
    <section id="ueber-uns" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:px-8 lg:py-24">
      <div className="overflow-hidden rounded-[28px] shadow-card">
        <img
          src="https://cdn.website.dish.co/media/9c/78/8280291/Moksha-Restaurant-DSC00671-min-jpg.jpg"
          alt="Stilvoller Innenbereich im Moksha"
          className="h-[380px] w-full object-cover object-center transition duration-700 hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="space-y-6 animate-fade-up">
        <p className="section-label">Über uns</p>
        <h2 className="font-display text-3xl leading-tight text-brand-graphite md:text-4xl">
          Gastfreundschaft mit Charakter, Geschmack und echter Leidenschaft
        </h2>
        <p className="text-base leading-relaxed text-brand-ink/80 md:text-lg">
          Bei Moksha verbinden wir authentische indische Küche mit einer stilvollen Cocktailbar und persönlichem Service.
          Unsere Gerichte entstehen aus traditionellen Gewürzen, frischen Zutaten und handwerklicher Präzision.
        </p>
        <p className="text-base leading-relaxed text-brand-ink/80 md:text-lg">
          Ob romantischer Abend, Familienfeier oder ein entspannter Dinner-Moment im Sommer- und Wintergarten: Wir schaffen einen Ort, an dem sich Genuss und Atmosphäre natürlich ergänzen.
        </p>
      </div>
    </section>
  )
}

export default AboutSection
