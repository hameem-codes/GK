import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Minus, Plus } from 'lucide-react'
import type { ProjectRecord, ServiceType } from '../data/projects'

interface KarnatakaMapProps {
  projects: ProjectRecord[]
  selectedId: string | null
  onSelect: (id: string) => void
}

const SERVICE_COLORS: Record<ServiceType, string> = {
  Installations: '#9C4A1A',
  Modernization: '#2E5A36',
  Repairs: '#D9822B',
  'AMC & Maintenance': '#8C857D',
}

function createMarkerIcon(serviceType: ServiceType, isSelected: boolean) {
  const color = SERVICE_COLORS[serviceType]
  const size = isSelected ? 34 : 26
  const halo = isSelected
    ? `<circle cx="17" cy="17" r="16" fill="${color}" fill-opacity="0.18" />`
    : ''

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 34 34">
      ${halo}
      <path d="M17 4C11.477 4 7 8.477 7 14c0 7.5 10 16 10 16s10-8.5 10-16c0-5.523-4.477-10-10-10z" fill="${color}" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="17" cy="14" r="3.5" fill="#FFFFFF"/>
    </svg>
  `

  return L.divIcon({
    html: svg,
    className: 'gk-project-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size - 2],
    tooltipAnchor: [0, -size + 6],
  })
}

export function KarnatakaMap({
  projects,
  selectedId,
  onSelect,
}: KarnatakaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersLayerRef = useRef<L.LayerGroup | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [13.9, 76.6],
      zoom: 7,
      minZoom: 6,
      maxZoom: 14,
      zoomControl: false,
      attributionControl: true,
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    const tilePane = map.getPane('tilePane')
    if (tilePane) {
      tilePane.style.filter = 'saturate(0.45) contrast(0.95) brightness(1.04)'
    }

    const layerGroup = L.layerGroup().addTo(map)
    mapRef.current = map
    markersLayerRef.current = layerGroup

    return () => {
      map.remove()
      mapRef.current = null
      markersLayerRef.current = null
    }
  }, [])

  useEffect(() => {
    const layer = markersLayerRef.current
    const map = mapRef.current
    if (!layer || !map) return

    layer.clearLayers()

    projects.forEach((project) => {
      const isSelected = project.id === selectedId
      const marker = L.marker([project.latitude, project.longitude], {
        icon: createMarkerIcon(project.serviceType, isSelected),
        zIndexOffset: isSelected ? 500 : 0,
      })

      marker.bindTooltip(
        `<div style="font-family: Manrope, sans-serif; font-size: 11px; line-height: 1.35;">
          <strong style="color:#261D17;">${project.location}</strong><br/>
          <span style="color:#574C44;">${project.weighbridgeType}</span>
        </div>`,
        { direction: 'top', opacity: 0.96 },
      )

      marker.on('click', () => {
        onSelect(project.id)
      })

      marker.addTo(layer)
    })
  }, [projects, selectedId, onSelect])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    // Re-measure container width when the detail panel opens/closes
    const timer = window.setTimeout(() => {
      map.invalidateSize({ animate: false })
      if (!selectedId) {
        map.flyTo([13.9, 76.6], 7, { duration: 0.9, easeLinearity: 0.25 })
        return
      }
      const selected = projects.find((p) => p.id === selectedId)
      if (selected) {
        map.flyTo([selected.latitude, selected.longitude], 11, {
          duration: 1.1,
          easeLinearity: 0.25,
        })
      }
    }, 80)

    return () => window.clearTimeout(timer)
  }, [selectedId, projects])

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-[#261D17]/10 bg-[#EDE6DC] sm:h-[480px] lg:h-[510px]">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Interactive map of G-Kay projects in Karnataka"
      />

      {/* Legend */}
      <div className="pointer-events-auto absolute left-3 top-3 z-[400] rounded-xl border border-[#261D17]/10 bg-[#FAF6F1]/95 p-3 shadow-sm">
        <p className="font-sans text-[11px] font-semibold text-[#261D17]">
          Project Locations
        </p>
        <ul className="mt-2 space-y-1.5 font-sans text-[11px] text-[#574C44]">
          {(
            [
              ['Installations', '#9C4A1A'],
              ['Modernization', '#2E5A36'],
              ['Repairs', '#D9822B'],
              ['AMC & Maintenance', '#8C857D'],
            ] as const
          ).map(([label, color]) => (
            <li key={label} className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Custom Zoom Controls */}
      <div className="pointer-events-auto absolute bottom-3 right-3 z-[400] flex flex-col overflow-hidden rounded-xl border border-[#261D17]/12 bg-[#FAF6F1]/95 shadow-sm">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label="Zoom in map"
          className="flex h-8 w-8 items-center justify-center border-b border-[#261D17]/10 text-[#261D17] hover:bg-[#EFE7DE]"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label="Zoom out map"
          className="flex h-8 w-8 items-center justify-center text-[#261D17] hover:bg-[#EFE7DE]"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
