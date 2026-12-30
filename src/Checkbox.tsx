import type { ComponentPropsWithRef } from 'react'
/** Props for Checkbox. */
export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  /** Label for the control. */
  label: string
}
/** Toggle a native checkbox. */
export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="ns-toggle">
      <input {...props} type="checkbox" />
      <span>{label}</span>
    </label>
  )
}
