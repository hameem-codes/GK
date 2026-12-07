import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { contactConfig } from '../data/contact'

export function ContactDetails() {
  return (
    <div className="divide-y divide-[#261D17]/10 border-y border-[#261D17]/10">
      {/* Call Us */}
      <div className="flex items-start gap-4 py-5">
        <span
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#261D17]/12 bg-[#FBF7F2] text-[#C66B24]"
          aria-hidden="true"
        >
          <Phone className="h-4 w-4" strokeWidth={1.7} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#786D65]">
            Call Us
          </p>
          <p className="mt-1 font-sans text-base font-medium text-[#261D17]">
            {contactConfig.phoneDisplay}
          </p>
          <a
            href={contactConfig.phoneHref}
            className="mt-1.5 inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#C66B24] transition-colors hover:text-[#261D17]"
          >
            <span>Call Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Email Us */}
      <div className="flex items-start gap-4 py-5">
        <span
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#261D17]/12 bg-[#FBF7F2] text-[#C66B24]"
          aria-hidden="true"
        >
          <Mail className="h-4 w-4" strokeWidth={1.7} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#786D65]">
            Email Us
          </p>
          <p className="mt-1 break-all font-sans text-base font-medium text-[#261D17]">
            {contactConfig.email}
          </p>
          <a
            href={contactConfig.emailHref}
            className="mt-1.5 inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#C66B24] transition-colors hover:text-[#261D17]"
          >
            <span>Send Email</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Visit Our Office */}
      <div className="flex items-start gap-4 py-5">
        <span
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#261D17]/12 bg-[#FBF7F2] text-[#C66B24]"
          aria-hidden="true"
        >
          <MapPin className="h-4 w-4" strokeWidth={1.7} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#786D65]">
            Visit Our Office
          </p>
          <p className="mt-1 font-sans text-sm leading-relaxed text-[#261D17] sm:text-[15px]">
            {contactConfig.address}
          </p>
          <a
            href={contactConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#C66B24] transition-colors hover:text-[#261D17]"
          >
            <span>Get Directions</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
