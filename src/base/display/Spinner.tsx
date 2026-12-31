import type { SpinnerProps } from './types'

/** Indicate an ongoing operation. */
export function Spinner({ label, size = 20 }: SpinnerProps) {
  return (
    <span role="status" className="ns-spinner">
      <span className="ns-button__spinner" style={{ width: size, height: size }} aria-hidden="true" />
      {label}
    </span>
  )
}
