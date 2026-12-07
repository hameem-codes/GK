type SectionLabelProps = {
  children: string
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="section-label">
      <span className="section-label-mark" aria-hidden="true" />
      {children}
    </p>
  )
}
