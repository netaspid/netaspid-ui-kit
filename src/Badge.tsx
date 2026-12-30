import type { ReactNode } from 'react'
export interface BadgeProps {
  children: ReactNode
  count: number
  max?: number
}
export function Badge({ children, count, max = 99 }: BadgeProps) {
  return (
    <span className="ns-badge">
      {children}
      {count > 0 && <b>{count > max ? `${max}+` : count}</b>}
    </span>
  )
}
