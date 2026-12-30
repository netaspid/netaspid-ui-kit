import { useState, type ComponentPropsWithRef } from 'react'
export interface ColorPickerProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'value' | 'defaultValue'> {
  label: string
  value?: string
  defaultValue?: string
}

export function ColorPicker({ label, defaultValue = '#145BFA', value, onChange, ...props }: ColorPickerProps) {
  const [current, setCurrent] = useState(defaultValue)
  return (
    <label className="ns-color">
      {label}
      <input {...props} type="color" value={value ?? current} onChange={event => {
        setCurrent(event.target.value)
        onChange?.(event)
      }} />
      <code>{(value ?? current).toUpperCase()}</code>
    </label>
  )
}
