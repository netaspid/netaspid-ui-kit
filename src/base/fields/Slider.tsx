import type { SliderProps } from './types'
import { useInputValue } from './useInputValue'

/** Adjust a value with a native range input. */
export function Slider({ label, unit = '%', defaultValue, ...props }: SliderProps) {
  const input = useInputValue({ ...props, defaultValue }, 50, (node) => node.valueAsNumber)
  return (
    <label className="ns-slider">
      <span>
        {label}
        <b>
          {input.value} {unit}
        </b>
      </span>
      <input {...props} type="range" {...input} />
    </label>
  )
}
