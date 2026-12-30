import type { ComponentPropsWithRef } from 'react'
/** Props for Switch. */
export interface SwitchProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  /** Label for the control. */
  label: string
}
/** Toggle a binary setting. */
export function Switch({ label, ...props }: SwitchProps) {
  return (
    <label className="ns-toggle ns-toggle--switch">
      <span>{label}</span>
      <input {...props} type="checkbox" role="switch" />
    </label>
  )
}
