import { useState, type ComponentPropsWithRef } from 'react'
export interface SliderProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'defaultValue' | 'value'> {
  label: string
  value?: number
  defaultValue?: number
  unit?: string
}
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
