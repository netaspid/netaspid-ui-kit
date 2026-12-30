import type { ComponentPropsWithRef } from 'react'
export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  label: string
}
export function Radio({ label, ...props }: RadioProps) {
  return (
    <label className="ns-toggle">
      <input {...props} type="radio" />
      <span>{label}</span>
    </label>
  )
}
