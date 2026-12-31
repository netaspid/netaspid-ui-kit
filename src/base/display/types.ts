import type { ReactNode } from 'react'

/** Props for Avatar. */
export interface AvatarProps {
  /** Full name used for the accessible label and fallback initials. */
  name: string
  /** Fallback initials for the avatar. */
  initials?: string
  /** Image URL. */
  src?: string
  /** Avatar background color. */
  color?: string
  /** Called when the avatar is activated. */
  onClick?: () => void
}

/** Props for Badge. */
export interface BadgeProps {
  /** Content rendered inside the component. */
  children: ReactNode
  /** Badge count. */
  count: number
  /** Counts above this limit display the limit followed by a plus sign. Defaults to 99. */
  max?: number
}

/** Props for Divider. */
export interface DividerProps {
  /** Content rendered inside the component. */
  children?: ReactNode
}

/** Props for Progress. */
export interface ProgressProps {
  /** Label for the control. */
  label: string
  /** Progress in the same units as max. */
  value: number
  /** Value representing completion. Defaults to 100. */
  max?: number
}

/** Props for Skeleton. */
export interface SkeletonProps {
  /** Number of placeholder lines. Defaults to three. */
  lines?: number
  /** Include a circular avatar placeholder. Defaults to true. */
  avatar?: boolean
  /** Label for the control. */
  label?: string
}

/** Props for Spinner. */
export interface SpinnerProps {
  /** Label for the control. */
  label: string
  /** Diameter in pixels. Defaults to 20. */
  size?: number
}

/** Props for Status. */
export interface StatusProps {
  /** Content rendered inside the component. */
  children: ReactNode
  /** Status color. Defaults to neutral. */
  tone?: 'success' | 'warning' | 'danger' | 'neutral'
}

/** Props for Tooltip. */
export interface TooltipProps {
  /** Content rendered inside the component. */
  children: ReactNode
  /** Tooltip content. */
  content: ReactNode
}
