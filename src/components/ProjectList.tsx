import { MapPin } from 'lucide-react'
import type { ProjectRecord } from '../data/projects'

interface ProjectListProps {
  projects: ProjectRecord[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function ProjectList({
  projects,
  selectedId,
  onSelect,
}: ProjectListProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#261D17]/10 bg-[#FBF7F2] p-4">
      <div className="flex items-center justify-between border-b border-[#261D17]/10 pb-3">
        <h3 className="font-sans text-sm font-semibold text-[#261D17]">
          Project List ({projects.length})
        </h3>
        <span className="font-sans text-[11px] font-medium text-[#786D65]">
          Sample Data
        </span>
      </div>

      {projects.length === 0 ? (
        <div className="flex flex-1 items-center justify-center py-12 text-center font-sans text-xs text-[#786D65]">
          No projects match the selected filters.
        </div>
      ) : (
        <div className="mt-3 flex max-h-[430px] flex-col gap-2.5 overflow-y-auto pr-1">
          {projects.map((project) => {
            const isSelected = project.id === selectedId
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelect(project.id)}
                aria-pressed={isSelected}
                className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C66B24] ${
                  isSelected
                    ? 'border-[#C66B24] bg-[#F5ECE2] shadow-sm'
                    : 'border-[#261D17]/10 bg-white hover:border-[#C66B24]/50'
                }`}
              >
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-[#EAE2D7]">
                  <img
                    src={project.images[0]}
                    alt={project.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-sans text-xs font-semibold text-[#261D17] sm:text-[13px]">
                    {project.name}
                  </p>
                  <p className="truncate font-sans text-[11px] text-[#574C44]">
                    {project.weighbridgeType}
                  </p>
                  <p className="mt-1 flex items-center gap-1 font-sans text-[11px] text-[#786D65]">
                    <MapPin className="h-3 w-3 shrink-0 text-[#C66B24]" aria-hidden="true" />
                    <span className="truncate">
                      {project.location}, {project.state}
                    </span>
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
