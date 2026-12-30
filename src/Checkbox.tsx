import type { ComponentPropsWithRef } from 'react'
export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  label: string
}
export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="ns-toggle">
      <input {...props} type="checkbox" />
      <span>{label}</span>
    </label>
  )
}
