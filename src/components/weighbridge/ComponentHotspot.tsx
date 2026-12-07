import type { CalloutSpec, WeighbridgePartId } from '../../data/weighbridgeConfig'
import { MadeInIndiaBadge } from './MadeInIndiaBadge'

export interface ProjectedCallout {
  id: WeighbridgePartId
  ax: number
  ay: number
  lx: number
  ly: number
  visible: boolean
}

interface ComponentHotspotProps {
  callouts: CalloutSpec[]
  projected: Record<string, ProjectedCallout>
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function ComponentHotspot({
  callouts,
  projected,
  selectedPart,
  onSelect,
}: ComponentHotspotProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Copper Connector Lines & Circular Endpoints */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        {callouts.map((c) => {
          const pt = projected[c.id]
          if (!pt || !pt.visible) return null
          const isSelected = selectedPart === c.id
          const midY = pt.ly + (pt.ay - pt.ly) * 0.45

          return (
            <g key={`leader-${c.id}`}>
              <polyline
                points={`${pt.lx},${pt.ly} ${pt.lx},${midY} ${pt.ax},${pt.ay}`}
                fill="none"
                stroke={isSelected ? '#A45F3A' : 'rgba(217, 130, 43, 0.85)'}
                strokeWidth={isSelected ? 1.85 : 1.35}
              />
              <circle
                cx={pt.ax}
                cy={pt.ay}
                r={isSelected ? 5 : 4}
                fill="#E07D26"
                stroke="#FFFFFF"
                strokeWidth={1.6}
              />
            </g>
          )
        })}
      </svg>

      {/* Floating White Callout Pills */}
      {callouts.map((c) => {
        const pt = projected[c.id]
        if (!pt || !pt.visible) return null
        const isSelected = selectedPart === c.id

        return (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            aria-pressed={isSelected}
            aria-label={`Inspect ${c.title}`}
            style={{
              left: `${pt.lx}px`,
              top: `${pt.ly}px`,
              transform: 'translate(-50%, -50%)',
            }}
            className={`pointer-events-auto absolute flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-left font-sans shadow-sm transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A45F3A] ${
              isSelected
                ? 'z-20 border-[#A45F3A] bg-[#40291D] text-white shadow-md'
                : 'z-10 border-[#292522]/10 bg-white/95 text-[#292522] hover:border-[#A45F3A]/60 hover:bg-white'
            }`}
          >
            <div className="leading-tight">
              <span className="block text-[11px] font-semibold tracking-tight sm:text-xs">
                {c.title}
              </span>
              {c.subtitle && (
                <span
                  className={`hidden text-[10px] sm:block ${
                    isSelected ? 'text-white/80' : 'text-[#6D655E]'
                  }`}
                >
                  {c.subtitle}
                </span>
              )}
            </div>
            {c.showMadeInIndia && <MadeInIndiaBadge variant="mini" />}
          </button>
        )
      })}
    </div>
  )
}
