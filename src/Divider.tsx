import type { ReactNode } from 'react'
/** Props for Divider. */
export interface DividerProps {
  /** Content rendered inside the component. */
  children?: ReactNode
}
/** Separate content with an optional caption. */
export function Divider({ children }: DividerProps) {
  return <div className="ns-divider" role="separator">{children}</div>
}
