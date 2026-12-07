import {
  bottomConfigDetails,
  configSpecificPanelItem,
  sharedPanelItems,
  type InstallationConfig,
  type WeighbridgePartId,
} from '../../data/weighbridgeConfig'
import { PitlessIcon, PitTypeIcon } from './ConfigurationToggle'
import { MadeInIndiaBadge } from './MadeInIndiaBadge'

interface ComponentInformationPanelProps {
  config: InstallationConfig
  selectedPart: WeighbridgePartId | null
  onSelectPart: (part: WeighbridgePartId) => void
}

function PartOutlineIcon({ id }: { id: WeighbridgePartId }) {
  switch (id) {
    case 'main-ibeam':
    case 'cross-ibeam':
      return (
        <svg
          viewBox="0 0 28 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="h-6 w-6 text-[#5C534C]"
          aria-hidden="true"
        >
          <path d="M4 7L12 3H24L16 7H4Z" />
          <path d="M4 7V10H8V17H4V20H16V17H12V10H16V7" />
          <path d="M16 20L24 16V13L19 15.5" />
          <path d="M16 10L24 6V3" />
        </svg>
      )
    case 'weighing-deck':
      return (
        <svg
          viewBox="0 0 28 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="h-6 w-6 text-[#5C534C]"
          aria-hidden="true"
        >
          <path d="M3 13L15 6L25 11L13 18L3 13Z" />
          <path d="M3 13V16L13 21L25 14V11" />
          <circle cx="10" cy="12" r="0.7" fill="currentColor" />
          <circle cx="14" cy="10" r="0.7" fill="currentColor" />
          <circle cx="14" cy="14" r="0.7" fill="currentColor" />
          <circle cx="18" cy="12" r="0.7" fill="currentColor" />
        </svg>
      )
    case 'load-cells':
      return (
        <svg
          viewBox="0 0 28 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="h-6 w-6 text-[#5C534C]"
          aria-hidden="true"
        >
          <rect x="6" y="4" width="16" height="3" rx="0.8" />
          <rect x="4" y="17" width="20" height="3" rx="0.8" />
          <path d="M10 7V17" />
          <path d="M18 7V17" />
          <circle cx="14" cy="12" r="2.2" />
          <path d="M22 12H26" />
        </svg>
      )
    case 'approach-ramp':
      return <PitlessIcon className="h-5 w-7 text-[#5C534C]" />
    case 'concrete-pit':
      return <PitTypeIcon className="h-5 w-7 text-[#5C534C]" />
    default:
      return null
  }
}

export function ComponentInformationPanel({
  config,
  selectedPart,
  onSelectPart,
}: ComponentInformationPanelProps) {
  const items = [...sharedPanelItems, configSpecificPanelItem[config]]

  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item) => {
        const isSelected = selectedPart === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPart(item.id)}
            aria-pressed={isSelected}
            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A45F3A] ${
              isSelected
                ? 'border-[#A45F3A] bg-white shadow-sm'
                : 'border-[#292522]/10 bg-[#FAF6F1] hover:border-[#A45F3A]/45 hover:bg-white'
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F3ECE3]">
              <PartOutlineIcon id={item.id} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-sans text-[13px] font-semibold leading-snug text-[#292522]">
                {item.title}
              </p>
              <p className="font-sans text-[11px] leading-snug text-[#6D655E]">
                {item.subtitle}
              </p>
            </div>

            {item.showMadeInIndia && <MadeInIndiaBadge variant="inline" />}
          </button>
        )
      })}
    </div>
  )
}

export function BottomInformationPanels({
  config,
}: {
  config: InstallationConfig
}) {
  const activeDetail = bottomConfigDetails[config]

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
      {/* Left Panel: Made in India */}
      <div className="flex items-center gap-4 rounded-2xl border border-[#292522]/10 bg-[#FAF6F1] px-5 py-4 shadow-sm sm:gap-5">
        <MadeInIndiaBadge variant="banner" />
        <div className="border-l border-[#292522]/10 pl-4 sm:pl-5">
          <h3 className="font-sans text-sm font-semibold text-[#292522] sm:text-base">
            Load Cells Made in India
          </h3>
          <p className="mt-0.5 font-sans text-xs leading-relaxed text-[#5C534C]">
            Reliable, high-precision load cells sourced from trusted Indian
            manufacturers.
          </p>
        </div>
      </div>

      {/* Right Panel: Active Configuration Info */}
      <div className="flex items-center gap-4 rounded-2xl border border-[#292522]/10 bg-[#FAF6F1] px-5 py-4 shadow-sm sm:gap-5">
        <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl bg-[#F3ECE3] text-[#40291D]">
          {config === 'pitless' ? (
            <PitlessIcon className="h-6 w-10" />
          ) : (
            <PitTypeIcon className="h-6 w-10" />
          )}
        </div>
        <div className="border-l border-[#292522]/10 pl-4 sm:pl-5">
          <h3 className="font-sans text-sm font-semibold text-[#292522] sm:text-base">
            {activeDetail.title}
          </h3>
          <p className="mt-0.5 font-sans text-xs leading-relaxed text-[#5C534C]">
            {activeDetail.description}
          </p>
        </div>
      </div>
    </div>
  )
}
