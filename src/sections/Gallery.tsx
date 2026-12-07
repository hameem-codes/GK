import { useCallback, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GalleryCard } from '../components/GalleryCard'
import { GalleryLightbox } from '../components/GalleryLightbox'
import { SectionLabel } from '../components/SectionLabel'
import { galleryItems } from '../data/gallery'

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const featuredItem = galleryItems[0]
  const supportingItems = galleryItems.slice(1)

  const handleClose = useCallback(() => setActiveIndex(null), [])

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length,
    )
  }, [])

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length,
    )
  }, [])

  return (
    <motion.section
      id="gallery"
      aria-labelledby="gallery-heading"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="bg-[#FAF6F1] px-5 py-16 text-[#261D17] sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionLabel>OUR GALLERY</SectionLabel>
            <h2
              id="gallery-heading"
              className="mt-3 font-sans text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#261D17] sm:text-4xl lg:text-[2.75rem]"
            >
              Built for precision.
              <br />
              <span className="text-[#786D65]">Captured in action.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#D9822B]/65 pl-4 font-sans text-sm leading-relaxed text-[#574C44] sm:text-[15px]">
              Explore our weighbridge installations, technical service, calibration,
              fabrication and industrial weighing systems in operation.
            </p>
            <div className="mt-5 pl-4">
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className="inline-flex items-center gap-2 rounded-full bg-[#3B2E26] px-5 py-2.5 font-sans text-xs font-medium tracking-wide text-[#FAF6F1] transition-colors hover:bg-[#261D17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9822B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F1]"
              >
                <span>View Full Gallery</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="mt-10 space-y-5 sm:mt-12">
          {featuredItem && (
            <GalleryCard
              item={featuredItem}
              onSelect={() => setActiveIndex(0)}
            />
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportingItems.map((item, idx) => (
              <GalleryCard
                key={item.id}
                item={item}
                onSelect={() => setActiveIndex(idx + 1)}
              />
            ))}
          </div>
        </div>
      </div>

      <GalleryLightbox
        items={galleryItems}
        activeIndex={activeIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </motion.section>
  )
}
