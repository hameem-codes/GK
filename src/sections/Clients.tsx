import { motion } from 'framer-motion'
import { ClientLogoGrid } from '../components/ClientLogoGrid'
import { SectionLabel } from '../components/SectionLabel'

export function Clients() {
  return (
    <motion.section
      className="clients-section"
      id="clients"
      aria-labelledby="clients-heading"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="clients-overlay" aria-hidden="true" />
      <div className="clients-inner">
        <div className="clients-copy">
          <SectionLabel>OUR CLIENTS</SectionLabel>
          <h2 id="clients-heading">
            Trusted by industry
            <br />
            <span>leaders across sectors.</span>
          </h2>
          <p>
            We are proud to partner with leading businesses across industries, supporting their weighing and operations with reliable, long-term solutions.
          </p>
        </div>
        <ClientLogoGrid />
      </div>
    </motion.section>
  )
}
