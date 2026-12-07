import { ArrowUpRight, Phone } from 'lucide-react'
import { contactConfig } from '../data/contact'

export function SupportBanner() {
  return (
    <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-[#2E241E] px-6 py-6 text-[#FAF6F1] sm:px-8 lg:mt-12 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex items-center gap-3">
          <span
            className="h-6 w-1 rounded-full bg-[#C66B24]"
            aria-hidden="true"
          />
          <p className="font-sans text-base font-semibold tracking-wide sm:text-lg">
            SERVICE FIRST. ALWAYS.
          </p>
        </div>

        <p className="max-w-xl font-sans text-xs leading-relaxed text-[#FAF6F1]/80 sm:border-l sm:border-[#FAF6F1]/15 sm:pl-6 sm:text-sm">
          From installation and calibration to repairs and maintenance, G-Kay is
          committed to keeping your weighing operations running.
        </p>
      </div>

      <a
        href={contactConfig.phoneHref}
        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#FAF6F1]/30 bg-transparent px-5 py-2.5 font-sans text-xs font-semibold text-[#FAF6F1] transition-colors hover:border-[#C66B24] hover:bg-[#C66B24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C66B24]"
      >
        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Call for Technical Support</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  )
}
