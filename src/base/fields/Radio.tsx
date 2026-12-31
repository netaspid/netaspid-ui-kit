import type { RadioProps } from './types'

/** Choose one option in a named radio group. */
export function Radio({ label, ...props }: RadioProps) {
  return (
    <label className="ns-toggle">
      <input {...props} type="radio" />
      <span>{label}</span>
    </label>
  )
}
