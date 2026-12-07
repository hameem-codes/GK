import { motion } from 'framer-motion'
import type { Client } from '../data/clients'

type ClientLogoProps = {
  client: Client
}

export function ClientLogo({ client }: ClientLogoProps) {
  return (
    <motion.a
      className={`client-logo${client.placeholder ? ' is-placeholder' : ''}`}
      href={client.website ?? `#${client.id}`}
      aria-label={client.name}
      whileHover={{ y: -3, borderColor: 'rgba(255, 255, 255, 0.42)' }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {client.logoSrc ? (
        <div className="flex flex-col items-center justify-center gap-2.5 px-3 py-3 text-center">
          <img
            src={client.logoSrc}
            alt={client.alt}
            loading="lazy"
            decoding="async"
            className="max-h-16 w-auto max-w-[90%] object-contain"
          />
          <span className="font-sans text-[11px] font-medium tracking-wide text-[#FAF6F1]/80">
            {client.name}
          </span>
        </div>
      ) : (
        <span className="client-logo-wordmark" aria-hidden="true">
          {client.logo.split('\n').map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
      )}
    </motion.a>
  )
}
