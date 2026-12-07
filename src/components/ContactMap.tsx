import { ArrowUpRight, MapPin } from 'lucide-react'
import { contactConfig } from '../data/contact'

export function ContactMap() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#261D17]/10 bg-[#FBF7F2] p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[#C66B24]" aria-hidden="true" />
          <h3 className="font-sans text-base font-semibold text-[#261D17]">
            Find our location
          </h3>
        </div>

        <a
          href={contactConfig.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#261D17]/15 bg-white px-3.5 py-1.5 font-sans text-xs font-medium text-[#261D17] transition-colors hover:border-[#C66B24] hover:text-[#C66B24]"
        >
          <span>View on Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-xl border border-[#261D17]/10 bg-[#EAE2D7] sm:min-h-[380px]">
        <iframe
          title="G-Kay Weighbridges Office Location — Tumakuru, Karnataka"
          src={contactConfig.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[320px] w-full border-0 sm:min-h-[380px]"
          allowFullScreen
        />
      </div>
    </div>
  )
}
