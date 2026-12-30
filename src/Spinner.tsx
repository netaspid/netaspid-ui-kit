/** Props for Spinner. */
export interface SpinnerProps {
  /** Label for the control. */
  label: string
  /** Diameter in pixels. Defaults to 20. */
  size?: number
}
/** Indicate an ongoing operation. */
export function Spinner({ label, size = 20 }: SpinnerProps) {
  return (
    <span role="status" className="ns-spinner">
      <span className="ns-button__spinner" style={{ width: size, height: size }} aria-hidden="true" />
      {label}
    </span>
  )
}
