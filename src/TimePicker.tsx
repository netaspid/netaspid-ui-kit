import { Input, type InputProps } from './Input'
/** Props for TimePicker. */
export type TimePickerProps = Omit<InputProps, 'type'>
/** Choose a time with the browser time control. */
export function TimePicker(props: TimePickerProps) {
  return <Input {...props} type="time" />
}
