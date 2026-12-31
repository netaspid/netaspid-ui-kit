import type { DividerProps } from './types'

/** Separate content with an optional caption. */
export function Divider({ children }: DividerProps) {
  return (
    <div className="ns-divider" role="separator">
      {children}
    </div>
  )
}
