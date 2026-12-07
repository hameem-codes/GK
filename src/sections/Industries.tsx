import { industries } from '../data/industries'
import { SectionLabel } from '../components/SectionLabel'
import { IndustryCard } from '../components/IndustryCard'

export function Industries() {
  return (
    <section className="industries-section" id="industries" aria-labelledby="industries-heading">
      <div className="industries-inner">
        <div className="industries-header">
          <div className="industries-heading-copy">
            <SectionLabel>INDUSTRIES WE SERVE</SectionLabel>
            <h2 id="industries-heading">
              Trusted weighing solutions
              <br />
              <span>across key industries.</span>
            </h2>
          </div>
          <div className="industries-intro">
            <p>
              Our weighbridges are built to meet the demanding needs of diverse industries, ensuring accurate and reliable operations at scale.
            </p>
          </div>
        </div>
        <div className="industries-grid">
          {industries.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </div>
      </div>
    </section>
  )
}
