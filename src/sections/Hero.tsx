import { HeroContent } from '../components/HeroContent'
import { Navbar } from '../components/Navbar'
import { TrustIndicators } from '../components/TrustIndicators'

export function Hero() {
  return (
    <main className="hero-shell" id="home">
      <div className="hero-image-shade" aria-hidden="true" />
      <Navbar />
      <HeroContent />
      <TrustIndicators />
    </main>
  )
}
