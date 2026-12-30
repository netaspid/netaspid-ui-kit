import type { ComponentPropsWithRef } from 'react'
/** Props for Radio. */
export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  /** Label for the control. */
  label: string
}
/** Choose one option in a named radio group. */
export function Radio({ label, ...props }: RadioProps) {
  return (
    <label className="ns-toggle">
      <input {...props} type="radio" />
      <span>{label}</span>
    </label>
  )
}
