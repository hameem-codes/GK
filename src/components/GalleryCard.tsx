import { ArrowUpRight } from 'lucide-react'
import type { GalleryItem } from '../data/gallery'

interface GalleryCardProps {
  item: GalleryItem
  onSelect: () => void
}

export function GalleryCard({ item, onSelect }: GalleryCardProps) {
  const isFeatured = Boolean(item.featured)

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`View ${item.title.toLowerCase()} in gallery`}
      className={`group relative block w-full overflow-hidden rounded-2xl border border-[#261D17]/10 bg-[#EDE6DC] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9822B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F1] ${
        isFeatured
          ? 'aspect-[16/10] sm:aspect-[21/9]'
          : 'aspect-[4/3]'
      }`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading={isFeatured ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Subtle bottom gradient for caption legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1410]/75 via-[#1A1410]/15 to-transparent transition-opacity duration-300 group-hover:from-[#1A1410]/85"
        aria-hidden="true"
      />

      {/* Caption & subtle view indicator */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F1]/95 sm:text-xs">
          <span className="text-[#FAF6F1]/70">{item.indexLabel} / </span>
          {item.title}
        </p>

        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#FAF6F1]/25 bg-[#1A1410]/40 text-[#FAF6F1] opacity-80 transition-all duration-300 group-hover:border-[#D9822B]/70 group-hover:bg-[#D9822B] group-hover:opacity-100 motion-reduce:transition-none"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  )
}
