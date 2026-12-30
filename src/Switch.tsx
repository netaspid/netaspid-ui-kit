import type { ComponentPropsWithRef } from 'react'
export interface SwitchProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  label: string
}
export function Switch({ label, ...props }: SwitchProps) {
  return (
    <label className="ns-toggle ns-toggle--switch">
      <span>{label}</span>
      <input {...props} type="checkbox" role="switch" />
    </label>
  )
}
