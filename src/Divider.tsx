import type { ReactNode } from 'react'
export interface DividerProps { children?: ReactNode }
export function Divider({ children }: DividerProps) {
  return <div className="ns-divider" role="separator">{children}</div>
}
