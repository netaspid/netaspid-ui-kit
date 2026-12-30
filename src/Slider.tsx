import { useState, type ComponentPropsWithRef } from 'react'
/** Props for Slider. */
export interface SliderProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'defaultValue' | 'value'> {
  /** Label for the control. */
  label: string
  /** Current controlled value. */
  value?: number
  /** Initial value. Defaults to 50. */
  defaultValue?: number
  /** Suffix for the displayed value. Defaults to %. */
  unit?: string
}
/** Adjust a value with a native range input. */
export function Slider({ label, unit = '%', defaultValue = 50, value, onChange, ...props }: SliderProps) {
  const [current, setCurrent] = useState(defaultValue)
  return (
    <label className="ns-slider">
      <span>{label}<b>{value ?? current} {unit}</b></span>
      <input {...props} type="range" value={value ?? current} onChange={event => {
        setCurrent(event.target.valueAsNumber)
        onChange?.(event)
      }} />
    </label>
  )
}
