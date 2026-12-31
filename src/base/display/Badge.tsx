import type { BadgeProps } from './types'

/** Show a count next to content. */
export function Badge({ children, count, max = 99 }: BadgeProps) {
  return (
    <span className="ns-badge">
      {children}
      {count > 0 && <b>{count > max ? `${max}+` : count}</b>}
    </span>
  )
}
