import { HeroActions } from './HeroActions'

export function HeroContent() {
  return (
    <div className="hero-content">
      <p className="hero-eyebrow">
        <span className="eyebrow-square" aria-hidden="true" />
        ELECTRONIC WEIGHBRIDGE SOLUTIONS
      </p>
      <h1>
        Precision weighing.
        <br />
        Service without
        <br />
        compromise.
      </h1>
      <p className="hero-support">
        “We Don&apos;t Just Build Weighbridges —
        <br />
        We Build Trust.”
      </p>
      <HeroActions />
    </div>
  )
}
