import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { galleryImages } from '../data/content'

function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeImage = activeIndex !== null ? galleryImages[activeIndex] : null

  return (
    <section id="galerie" className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-24" aria-label="Galerie">
      <div className="mb-10">
        <p className="section-label">Galerie</p>
        <h2 className="font-display text-3xl text-brand-graphite md:text-4xl">Eindrücke aus Restaurant, Garten und Bar</h2>
      </div>

      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {galleryImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="group mb-6 block w-full overflow-hidden rounded-3xl shadow-card"
            onClick={() => setActiveIndex(index)}
            aria-label={`${image.alt} vergrößern`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {activeImage ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Bildvorschau"
          onClick={() => setActiveIndex(null)}
        >
          <div className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-2xl border border-brand-line bg-brand-graphite">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 z-10 inline-flex rounded-full bg-brand-graphite/85 p-2 text-brand-cream transition hover:text-brand-gold"
              aria-label="Vorschau schließen"
            >
              <X size={18} />
            </button>
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[92vh] w-full object-contain"
            />
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default GallerySection
