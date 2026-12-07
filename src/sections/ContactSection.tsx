import { motion, useReducedMotion } from 'framer-motion'
import { ContactDetails } from '../components/ContactDetails'
import { ContactMap } from '../components/ContactMap'
import { SectionLabel } from '../components/SectionLabel'
import { SupportBanner } from '../components/SupportBanner'

export function ContactSection() {
  const prefersReducedMotion = Boolean(useReducedMotion())

  return (
    <motion.section
      id="contact"
      aria-labelledby="contact-heading"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="border-t border-[#261D17]/8 bg-[#F7F0E9] px-5 py-16 text-[#261D17] sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Header + Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionLabel>GET IN TOUCH</SectionLabel>
              <h2
                id="contact-heading"
                className="mt-3 font-sans text-3xl font-light leading-[1.12] tracking-[-0.02em] text-[#261D17] sm:text-4xl lg:text-[2.75rem]"
              >
                Let&apos;s get your{' '}
                <span className="font-normal text-[#9A6B4C]">
                  weighing operations
                </span>{' '}
                moving.
              </h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-[#574C44] sm:text-[15px]">
                Looking for a new weighbridge, maintenance support or technical
                assistance? Get in touch with our team. We&apos;re here to help.
              </p>
            </div>

            <div className="mt-8">
              <ContactDetails />
            </div>
          </div>

          {/* Right Column: Embedded Location Map */}
          <div className="lg:col-span-7">
            <ContactMap />
          </div>
        </div>

        {/* Full-Width Service Support Banner */}
        <SupportBanner />
      </div>
    </motion.section>
  )
}
