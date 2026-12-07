import type { CSSProperties } from 'react'

type BrandLogoProps = {
  compact?: boolean
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  const markStyle: CSSProperties = {
    width: compact ? 16 : 18,
    height: compact ? 16 : 18,
  }

  return (
    <a className="brand-logo" href="#home" aria-label="G-KAY Weighbridges home">
      <span className="brand-mark" style={markStyle} aria-hidden="true" />
      <span className="brand-copy">
        <span className="brand-name">G-KAY</span>
        <span className="brand-subtitle">WEIGHBRIDGES</span>
      </span>
    </a>
  )
}
