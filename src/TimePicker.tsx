import { Input, type InputProps } from './Input'
export type TimePickerProps = Omit<InputProps, 'type'>
export function TimePicker(props: TimePickerProps) {
  return <Input {...props} type="time" />
}
