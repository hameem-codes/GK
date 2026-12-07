import type { InstallationConfig } from '../../data/weighbridgeConfig'

interface ConfigurationToggleProps {
  value: InstallationConfig
  onChange: (value: InstallationConfig) => void
}

export function PitlessIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 17H38" />
      <path d="M5 17L15 9H34" />
      <path d="M15 9V17" />
      <path d="M25 9V17" />
      <path d="M34 9V17" />
    </svg>
  )
}

export function PitTypeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 6H9V16H31V6H38" />
      <path d="M9 6H31" />
      <path d="M13 6V12H27V6" />
    </svg>
  )
}

export function ConfigurationToggle({
  value,
  onChange,
}: ConfigurationToggleProps) {
  const isPitless = value === 'pitless'

  return (
    <div
      role="tablist"
      aria-label="Weighbridge installation configuration"
      className="inline-flex w-full items-center gap-1.5 rounded-full border border-[#292522]/15 bg-[#FBF7F2] p-1.5 shadow-sm sm:w-auto"
    >
      <button
        type="button"
        role="tab"
        aria-selected={isPitless}
        onClick={() => onChange('pitless')}
        className={`flex flex-1 items-center justify-center gap-3 rounded-full px-5 py-2.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A45F3A] sm:flex-initial ${
          isPitless
            ? 'bg-[#40291D] text-white shadow-sm'
            : 'bg-transparent text-[#292522] hover:bg-[#EFE7DE]'
        }`}
      >
        <PitlessIcon className="h-5 w-8 shrink-0" />
        <span className="leading-tight">
          <span className="block font-sans text-xs font-semibold sm:text-[13px]">
            Pit-less
          </span>
          <span
            className={`block font-sans text-[10px] ${
              isPitless ? 'text-white/80' : 'text-[#6D655E]'
            }`}
          >
            (Above Ground)
          </span>
        </span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={!isPitless}
        onClick={() => onChange('pittype')}
        className={`flex flex-1 items-center justify-center gap-3 rounded-full px-5 py-2.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A45F3A] sm:flex-initial ${
          !isPitless
            ? 'bg-[#40291D] text-white shadow-sm'
            : 'bg-transparent text-[#292522] hover:bg-[#EFE7DE]'
        }`}
      >
        <PitTypeIcon className="h-5 w-8 shrink-0" />
        <span className="leading-tight">
          <span className="block font-sans text-xs font-semibold sm:text-[13px]">
            Pit-type
          </span>
          <span
            className={`block font-sans text-[10px] ${
              !isPitless ? 'text-white/80' : 'text-[#6D655E]'
            }`}
          >
            (In-ground)
          </span>
        </span>
      </button>
    </div>
  )
}
