import { lazy, Suspense, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { ProjectDetailPanel } from '../components/ProjectDetailPanel'
import {
  ProjectFilters,
  type IndustryFilter,
  type ServiceFilter,
} from '../components/ProjectFilters'
import { ProjectList } from '../components/ProjectList'
import { SectionLabel } from '../components/SectionLabel'
import { projects } from '../data/projects'

const LazyKarnatakaMap = lazy(() =>
  import('../components/KarnatakaMap').then((m) => ({
    default: m.KarnatakaMap,
  })),
)

export function ProjectsSection() {
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('All')
  const [industryFilter, setIndustryFilter] = useState<IndustryFilter>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return projects.filter((p) => {
      if (serviceFilter !== 'All' && p.serviceType !== serviceFilter) {
        return false
      }
      if (industryFilter !== 'All' && p.industry !== industryFilter) {
        return false
      }
      if (query) {
        const hay = `${p.name} ${p.location} ${p.district} ${p.industry}`.toLowerCase()
        if (!hay.includes(query)) return false
      }
      return true
    })
  }, [serviceFilter, industryFilter, searchQuery])

  const activeProject = selectedId
    ? filteredProjects.find((p) => p.id === selectedId) ?? null
    : null

  const handleClearAll = () => {
    setServiceFilter('All')
    setIndustryFilter('All')
    setSearchQuery('')
  }

  return (
    <motion.section
      id="projects"
      aria-labelledby="projects-heading"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="border-t border-[#261D17]/8 bg-[#F7F0E9] px-5 py-16 text-[#261D17] sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Two-Column Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionLabel>OUR PROJECTS</SectionLabel>
            <h2
              id="projects-heading"
              className="mt-3 font-sans text-3xl font-light leading-[1.12] tracking-[-0.02em] text-[#261D17] sm:text-4xl lg:text-[2.75rem]"
            >
              Our work. Across industries.
              <br />
              <span className="font-normal text-[#9A6B4C]">
                Across Karnataka.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#C66B24]/65 pl-4 font-sans text-sm leading-relaxed text-[#574C44]">
              Explore our project locations and discover how G-Kay supports
              industrial weighing operations through installations, upgrades and
              technical services.
            </p>
            <div className="mt-3 flex items-center gap-1.5 pl-4 font-sans text-xs font-medium text-[#786D65]">
              <MapPin className="h-3.5 w-3.5 text-[#C66B24]" aria-hidden="true" />
              <span>Karnataka, India</span>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8">
          <ProjectFilters
            serviceFilter={serviceFilter}
            onServiceChange={setServiceFilter}
            industryFilter={industryFilter}
            onIndustryChange={setIndustryFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearAll={handleClearAll}
            totalCount={projects.length}
          />
        </div>

        {/* Map + Project List + Contextual Detail Panel */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className={activeProject ? 'lg:col-span-5' : 'lg:col-span-7'}>
            <Suspense
              fallback={
                <div className="flex h-[420px] w-full items-center justify-center rounded-2xl border border-[#261D17]/10 bg-[#EDE6DC] font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#786D65] sm:h-[480px] lg:h-[510px]">
                  Loading Karnataka Map...
                </div>
              }
            >
              <LazyKarnatakaMap
                projects={filteredProjects}
                selectedId={activeProject?.id ?? null}
                onSelect={setSelectedId}
              />
            </Suspense>
          </div>

          <div className={activeProject ? 'lg:col-span-3' : 'lg:col-span-5'}>
            <ProjectList
              projects={filteredProjects}
              selectedId={activeProject?.id ?? null}
              onSelect={setSelectedId}
            />
          </div>

          {activeProject && (
            <div className="lg:col-span-4">
              <ProjectDetailPanel
                project={activeProject}
                onClose={() => setSelectedId(null)}
              />
            </div>
          )}
        </div>
      </div>
    </motion.section>
  )
}
