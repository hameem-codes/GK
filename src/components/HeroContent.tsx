import { HeroActions } from './HeroActions'

export function HeroContent() {
  return (
    <div className="hero-content">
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
