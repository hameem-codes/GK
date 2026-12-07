import { motion } from 'framer-motion'
import type { Industry } from '../data/industries'

type IndustryCardProps = {
  industry: Industry
}

export function IndustryCard({ industry }: IndustryCardProps) {
  const Icon = industry.icon

  return (
    <motion.a
      className="industry-card"
      href={`#${industry.id}`}
      aria-label={`${industry.number} ${industry.title}`}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <img className="industry-card-image" src={industry.image} alt={industry.alt} loading="lazy" />
      <span className="industry-card-overlay" aria-hidden="true" />
      <span className="industry-card-content">
        <Icon className="industry-card-icon" size={38} strokeWidth={1.6} aria-hidden="true" />
        <span className="industry-card-title">{industry.title}</span>
      </span>
    </motion.a>
  )
}
