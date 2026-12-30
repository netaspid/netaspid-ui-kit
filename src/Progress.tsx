/** Props for Progress. */
export interface ProgressProps {
  /** Label for the control. */
  label: string
  /** Progress in the same units as max. */
  value: number
  /** Value representing completion. Defaults to 100. */
  max?: number
}

/** Display a value relative to its maximum. */
export function Progress({ label, value, max = 100 }: ProgressProps) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0
  return (
    <div className="ns-progress">
      <div><span>{label}</span><b>{Math.round(ratio * 100)} %</b></div>
      <progress aria-label={label} value={ratio} max={1} />
    </div>
  )
}
