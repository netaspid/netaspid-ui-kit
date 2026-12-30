export interface ProgressProps {
  label: string
  value: number
  max?: number
}

export function Progress({ label, value, max = 100 }: ProgressProps) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0
  return (
    <div className="ns-progress">
      <div><span>{label}</span><b>{Math.round(ratio * 100)} %</b></div>
      <progress aria-label={label} value={ratio} max={1} />
    </div>
  )
}
