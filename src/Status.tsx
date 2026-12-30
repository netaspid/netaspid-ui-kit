import type { ReactNode } from 'react'
export interface StatusProps {
  children: ReactNode
  tone?: 'success' | 'warning' | 'danger' | 'neutral'
}
export function Status({ tone = 'neutral', children }: StatusProps) {
  return <span className={`ns-status ns-status--${tone}`}>{children}</span>
}
