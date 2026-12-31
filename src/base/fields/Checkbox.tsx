import type { CheckboxProps } from './types'

/** Toggle a native checkbox. */
export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="ns-toggle">
      <input {...props} type="checkbox" />
      <span>{label}</span>
    </label>
  )
}
