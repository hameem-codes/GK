import { Crosshair, Headphones, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type TrustItem = {
  icon: LucideIcon
  title: string
  subtitle: string
}

const trustItems: TrustItem[] = [
  { icon: Headphones, title: '24×7', subtitle: 'Service Support' },
  { icon: Crosshair, title: 'High', subtitle: 'Accuracy' },
  { icon: ShieldCheck, title: 'Maximum', subtitle: 'Uptime' },
]

export function TrustIndicators() {
  return (
    <div className="trust-indicators" aria-label="G-KAY service assurances">
      {trustItems.map(({ icon: Icon, title, subtitle }, index) => (
        <div className="trust-item" key={title}>
          <Icon className="trust-icon" size={42} strokeWidth={1.45} aria-hidden="true" />
          <span className="trust-label">
            <strong>{title}</strong>
            <span>{subtitle}</span>
          </span>
          {index < trustItems.length - 1 && <span className="trust-separator" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}
