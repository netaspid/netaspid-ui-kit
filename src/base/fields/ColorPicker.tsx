import type { ColorPickerProps } from './types'
import { useInputValue } from './useInputValue'

/** Select a hexadecimal color. */
export function ColorPicker({ label, defaultValue, ...props }: ColorPickerProps) {
  const input = useInputValue({ ...props, defaultValue }, '#145BFA', (node) => node.value)
  return (
    <label className="ns-color">
      {label}
      <input {...props} type="color" {...input} />
      <code>{input.value.toUpperCase()}</code>
    </label>
  )
}
