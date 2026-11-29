import type { ReactNode, SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

function Svg({ size = 24, children, ...rest }: P & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const CameraIcon = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="9" width="34" height="24" rx="3" />
    <circle cx="20" cy="21" r="6.2" />
    <path d="M12 9V7h6" />
  </Svg>
)

export const ScanGridIcon = (p: P) => (
  <Svg {...p}>
    <rect x="6" y="6" width="28" height="28" rx="2" />
    <path d="M14 6v28M26 6v28M6 14h28M6 26h28" />
  </Svg>
)

export const GasIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="16" cy="17" r="6" />
    <circle cx="26" cy="24" r="4" />
    <path d="M20 20l3 2M20 24l3-2M16 23v5M26 28v4" />
  </Svg>
)

export const FlagIcon = (p: P) => (
  <Svg {...p}>
    <rect x="8" y="6" width="24" height="28" rx="3" />
    <path d="M14 16h12M14 22h8M25 24l4 4 6-6" />
  </Svg>
)

/* strip card icons (48-grid viewBox) */
export const CardCameraIcon = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="4" y="10" width="40" height="28" rx="3" />
    <circle cx="24" cy="24" r="7" />
    <path d="M14 10v-2h8" />
    <circle cx="37" cy="15" r="1.3" fill="currentColor" stroke="none" />
  </svg>
)
export const CardScanIcon = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="8" y="8" width="32" height="32" rx="2" />
    <path d="M17 8v32M31 8v32M8 17h32M8 31h32" />
  </svg>
)
export const CardGasIcon = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <circle cx="18" cy="20" r="7" />
    <circle cx="31" cy="28" r="4.5" />
    <path d="M24 23l4 2.5M24 27l4-2.5M18 27v6M31 32v5" />
  </svg>
)
export const CardFlagIcon = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <rect x="9" y="8" width="30" height="32" rx="3" />
    <path d="M16 20h16M16 27h10M29 30l4 4 8-8" />
  </svg>
)

export const SunIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="4.2" fill="currentColor" />
    <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round">
      <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" />
    </g>
  </svg>
)
export const MoonIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M20 14.5A8 8 0 1 1 9.5 4 6.4 6.4 0 0 0 20 14.5z" />
  </svg>
)
export const PlayIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M8 5v14l11-7z" />
  </svg>
)
export const PauseIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M7 5h4v14H7zM13 5h4v14h-4z" />
  </svg>
)
