import { useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react'
import type { ProjectRecord } from '../data/projects'

interface ProjectDetailPanelProps {
  project: ProjectRecord | null
  onClose?: () => void
}

export function ProjectDetailPanel({
  project,
  onClose,
}: ProjectDetailPanelProps) {
  const [imageIndex, setImageIndex] = useState(0)

  if (!project) {
    return (
      <aside className="flex h-full items-center justify-center rounded-2xl border border-[#261D17]/10 bg-[#FBF7F2] p-6 text-center font-sans text-xs text-[#786D65]">
        Select a project from the map or list to view details.
      </aside>
    )
  }

  const safeIndex = imageIndex % project.images.length
  const activeImage = project.images[safeIndex]

  return (
    <aside
      aria-live="polite"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#261D17]/10 bg-[#FBF7F2] p-4 sm:p-5"
    >
      <div>
        {/* Image Preview */}
        <div className="relative overflow-hidden rounded-xl border border-[#261D17]/10 bg-[#EAE2D7]">
          <img
            src={activeImage}
            alt={project.name}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full object-cover"
          />

          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#FAF6F1]/95 px-2.5 py-1 font-sans text-[10px] font-semibold text-[#2E5A36] shadow-sm">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            <span>{project.completionStatus}</span>
          </span>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute left-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#261D17] shadow hover:bg-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          {project.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setImageIndex(
                    (safeIndex - 1 + project.images.length) %
                      project.images.length,
                  )
                }
                aria-label="Previous project photo"
                className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#261D17] shadow hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setImageIndex((safeIndex + 1) % project.images.length)
                }
                aria-label="Next project photo"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#261D17] shadow hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Title & Location */}
        <div className="mt-4">
          <h3 className="font-sans text-lg font-semibold text-[#261D17]">
            {project.name}
          </h3>
          <p className="mt-0.5 font-sans text-xs text-[#574C44]">
            {project.weighbridgeType} · {project.serviceType}
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 font-sans text-xs text-[#786D65]">
            <MapPin className="h-3.5 w-3.5 text-[#C66B24]" aria-hidden="true" />
            <span>
              {project.district}, {project.state}
            </span>
          </p>
        </div>

        {/* Specification Table */}
        <dl className="mt-4 divide-y divide-[#261D17]/8 rounded-xl border border-[#261D17]/10 bg-white px-3.5 py-1 text-xs">
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-[#786D65]">Project Type</dt>
            <dd className="font-medium text-[#261D17]">
              {project.weighbridgeType}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-[#786D65]">Service Provided</dt>
            <dd className="font-medium text-[#261D17]">{project.serviceType}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-[#786D65]">Capacity</dt>
            <dd className="font-medium text-[#261D17]">{project.capacity}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 py-2">
            <dt className="text-[#786D65]">Industry</dt>
            <dd className="font-medium text-[#261D17]">{project.industry}</dd>
          </div>
        </dl>
      </div>

      {/* Google Maps CTA */}
      <div className="mt-4">
        <a
          href={project.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2E26] px-4 py-2.5 font-sans text-xs font-medium text-[#FAF6F1] transition-colors hover:bg-[#261D17]"
        >
          <span>View on Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  )
}
