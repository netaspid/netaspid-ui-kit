import { Input } from './Input'
import type { DatePickerProps } from './types'

/** Choose a date with the browser date control. */
export function DatePicker(props: DatePickerProps) {
  return <Input {...props} type="date" />
}
