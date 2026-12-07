import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceCard } from '../components/ServiceCard'

export function Services() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <div className="services-inner">
        <div className="services-header">
          <SectionHeading />
          <div className="services-intro">
            <div className="services-intro-copy">
              <p>
                From installation to lifetime support, we offer end-to-end weighbridge services to keep your operations accurate, compliant and uninterrupted.
              </p>
              <a className="services-cta" href="#services-grid">
                Explore All Services <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="services-grid" id="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}
