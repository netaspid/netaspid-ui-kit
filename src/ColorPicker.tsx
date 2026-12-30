import { useState, type ComponentPropsWithRef } from 'react'
/** Props for ColorPicker. */
export interface ColorPickerProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'value' | 'defaultValue'> {
  /** Label for the control. */
  label: string
  /** Controlled hexadecimal color. */
  value?: string
  /** Initial color. Defaults to #145BFA. */
  defaultValue?: string
}

/** Select a hexadecimal color. */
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
