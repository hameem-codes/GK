import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../data/gallery'

interface GalleryLightboxProps {
  items: GalleryItem[]
  activeIndex: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const prefersReducedMotion = useReducedMotion()
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined
  const activeItem = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        onPrev()
      } else if (event.key === 'ArrowRight') {
        onNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} — Image ${activeIndex + 1} of ${items.length}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100D]/90 p-4 sm:p-6"
        >
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }
            }
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#FAF6F1]/10 bg-[#1D1713] shadow-2xl"
          >
            {/* Top bar: counter & close */}
            <div className="flex items-center justify-between border-b border-[#FAF6F1]/10 px-4 py-3 sm:px-6">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F1]/75">
                {activeIndex + 1} / {items.length}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6F1]/15 text-[#FAF6F1]/80 transition-colors hover:border-[#FAF6F1]/40 hover:bg-[#FAF6F1]/10 hover:text-[#FAF6F1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9822B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#120E0B] p-2 sm:p-4">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
              />

              {/* Prev / Next controls */}
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF6F1]/20 bg-[#1D1713]/80 text-[#FAF6F1] transition-colors hover:border-[#D9822B] hover:bg-[#D9822B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9822B] sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF6F1]/20 bg-[#1D1713]/80 text-[#FAF6F1] transition-colors hover:border-[#D9822B] hover:bg-[#D9822B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9822B] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption footer */}
            <div className="border-t border-[#FAF6F1]/10 px-4 py-4 sm:px-6">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9822B]">
                {activeItem.indexLabel} / {activeItem.title}
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-[#FAF6F1]/85">
                {activeItem.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
