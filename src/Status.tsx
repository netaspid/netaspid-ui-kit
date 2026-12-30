import type { ReactNode } from 'react'
/** Props for Status. */
export interface StatusProps {
  /** Content rendered inside the component. */
  children: ReactNode
  /** Status color. Defaults to neutral. */
  tone?: 'success' | 'warning' | 'danger' | 'neutral'
}
/** Show a status with a semantic color. */
export function Status({ tone = 'neutral', children }: StatusProps) {
  return <span className={`ns-status ns-status--${tone}`}>{children}</span>
}
