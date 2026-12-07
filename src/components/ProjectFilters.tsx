import { Search, X } from 'lucide-react'
import type { IndustryType, ServiceType } from '../data/projects'

export type ServiceFilter = 'All' | ServiceType
export type IndustryFilter = 'All' | IndustryType

interface ProjectFiltersProps {
  serviceFilter: ServiceFilter
  onServiceChange: (value: ServiceFilter) => void
  industryFilter: IndustryFilter
  onIndustryChange: (value: IndustryFilter) => void
  searchQuery: string
  onSearchChange: (value: string) => void
  onClearAll: () => void
  totalCount: number
}

const serviceOptions: { value: ServiceFilter; label: string }[] = [
  { value: 'All', label: 'All Projects' },
  { value: 'Installations', label: 'Installations' },
  { value: 'Modernization', label: 'Modernization' },
  { value: 'Repairs', label: 'Repairs' },
  { value: 'AMC & Maintenance', label: 'AMC & Maintenance' },
]

const industryOptions: IndustryFilter[] = [
  'All',
  'Construction & Infrastructure',
  'Mining & Quarrying',
  'Manufacturing',
  'Logistics & Transportation',
  'Agriculture',
]

export function ProjectFilters({
  serviceFilter,
  onServiceChange,
  industryFilter,
  onIndustryChange,
  searchQuery,
  onSearchChange,
  onClearAll,
  totalCount,
}: ProjectFiltersProps) {
  const hasActiveFilters =
    serviceFilter !== 'All' ||
    industryFilter !== 'All' ||
    searchQuery.trim().length > 0

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#261D17]/10 bg-[#FBF7F2] p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Service Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-sans text-xs font-medium text-[#574C44]">
          Filter Projects:
        </span>
        {serviceOptions.map((opt) => {
          const isActive = serviceFilter === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onServiceChange(opt.value)}
              aria-pressed={isActive}
              className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C66B24] ${
                isActive
                  ? 'bg-[#3B2E26] text-[#FAF6F1]'
                  : 'border border-[#261D17]/12 bg-white text-[#261D17] hover:border-[#C66B24]/60'
              }`}
            >
              {opt.label}
              {opt.value === 'All' ? ` (${totalCount})` : ''}
            </button>
          )
        })}
      </div>

      {/* Industry Select & Search */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="project-industry-filter">
          Filter by industry
        </label>
        <select
          id="project-industry-filter"
          value={industryFilter}
          onChange={(e) => onIndustryChange(e.target.value as IndustryFilter)}
          className="rounded-full border border-[#261D17]/15 bg-white px-3.5 py-1.5 font-sans text-xs font-medium text-[#261D17] focus:border-[#C66B24] focus:outline-none"
        >
          {industryOptions.map((ind) => (
            <option key={ind} value={ind}>
              {ind === 'All' ? 'All Industries' : ind}
            </option>
          ))}
        </select>

        <div className="relative flex-1 sm:w-56">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#786D65]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by location or project"
            aria-label="Search projects by location or name"
            className="w-full rounded-full border border-[#261D17]/15 bg-white py-1.5 pl-8 pr-3 font-sans text-xs text-[#261D17] placeholder:text-[#786D65] focus:border-[#C66B24] focus:outline-none"
          />
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-1.5 font-sans text-xs font-medium text-[#C66B24] hover:bg-[#C66B24]/10"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>
    </div>
  )
}
