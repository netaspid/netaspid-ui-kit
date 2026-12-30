import type { ReactNode } from 'react'
/** Props for Badge. */
export interface BadgeProps {
  /** Content rendered inside the component. */
  children: ReactNode
  /** Badge count. */
  count: number
  /** Counts above this limit display the limit followed by a plus sign. Defaults to 99. */
  max?: number
}
/** Show a count next to content. */
export function Badge({ children, count, max = 99 }: BadgeProps) {
  return (
    <span className="ns-badge">
      {children}
      {count > 0 && <b>{count > max ? `${max}+` : count}</b>}
    </span>
  )
}
