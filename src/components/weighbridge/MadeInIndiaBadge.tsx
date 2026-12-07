interface MadeInIndiaBadgeProps {
  variant?: 'inline' | 'banner' | 'mini'
}

export function MadeInIndiaBadge({ variant = 'inline' }: MadeInIndiaBadgeProps) {
  if (variant === 'mini') {
    return (
      <svg
        width="20"
        height="14"
        viewBox="0 0 24 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 5.5C7 3 15 2.5 22 4.5C15 5.5 8 6.5 2 8.5V5.5Z"
          fill="#F48221"
        />
        <path
          d="M2 8.5C8 6.5 15 5.5 22 4.5C16 7.5 9 9 2 11V8.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M2 11C9 9 16 7.5 22 4.5C17 9 10 12 2 14V11Z"
          fill="#138808"
        />
      </svg>
    )
  }

  if (variant === 'banner') {
    return (
      <div className="flex shrink-0 flex-col items-center">
        <svg
          width="74"
          height="26"
          viewBox="0 0 80 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 14C18 6 48 3 77 7C50 9 22 13 3 19V14Z"
            fill="#F48221"
          />
          <path
            d="M3 19C22 13 50 9 77 7C52 14 25 19 3 23V19Z"
            fill="#FFFFFF"
          />
          <path
            d="M3 23C25 19 52 14 77 7C56 17 30 24 3 27V23Z"
            fill="#138808"
          />
        </svg>
        <span className="mt-0.5 font-sans text-[11px] font-extrabold leading-none tracking-[0.06em] text-[#292522]">
          MADE IN
        </span>
        <span className="font-sans text-[15px] font-black leading-none tracking-[0.04em] text-[#292522]">
          INDIA
        </span>
      </div>
    )
  }

  return (
    <div className="flex shrink-0 flex-col items-center border-l border-[#292522]/10 pl-3">
      <svg
        width="40"
        height="14"
        viewBox="0 0 80 28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 14C18 6 48 3 77 7C50 9 22 13 3 19V14Z"
          fill="#F48221"
        />
        <path
          d="M3 19C22 13 50 9 77 7C52 14 25 19 3 23V19Z"
          fill="#FFFFFF"
        />
        <path
          d="M3 23C25 19 52 14 77 7C56 17 30 24 3 27V23Z"
          fill="#138808"
        />
      </svg>
      <span className="mt-0.5 font-sans text-[8px] font-extrabold leading-none tracking-[0.05em] text-[#292522]">
        MADE IN
      </span>
      <span className="font-sans text-[10px] font-black leading-none tracking-[0.03em] text-[#292522]">
        INDIA
      </span>
    </div>
  )
}
