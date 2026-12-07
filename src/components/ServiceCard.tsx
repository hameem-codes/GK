import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Service } from '../data/services'

type ServiceCardProps = {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.a
      className="service-card"
      href={service.link ?? `#${service.id}`}
      aria-label={`${service.number} ${service.title}`}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <div className="service-card-image-wrap">
        <img className="service-card-image" src={service.image} alt={service.alt} loading="lazy" />
      </div>
      <div className="service-card-meta">
        <span className="service-card-number">{service.number}</span>
        <span className="service-card-title">{service.title}</span>
        <ArrowUpRight className="service-card-arrow" size={23} strokeWidth={1.7} aria-hidden="true" />
      </div>
    </motion.a>
  )
}
