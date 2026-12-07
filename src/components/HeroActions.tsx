import { motion } from 'framer-motion'

export function HeroActions() {
  return (
    <div className="hero-actions">
      <motion.a
        className="hero-button hero-button-primary"
        href="#contact"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.16 }}
      >
        Get a Service Quote <span aria-hidden="true">↗</span>
      </motion.a>
      <motion.a
        className="hero-button hero-button-secondary"
        href="#services"
        whileHover={{ y: -2, backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.16 }}
      >
        Explore Services
      </motion.a>
    </div>
  )
}
