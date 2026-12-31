import { Input } from './Input'
import type { TimePickerProps } from './types'

/** Choose a time with the browser time control. */
export function TimePicker(props: TimePickerProps) {
  return <Input {...props} type="time" />
}
