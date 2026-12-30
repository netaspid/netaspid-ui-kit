import { Input, type InputProps } from './Input'
/** Props for DatePicker. */
export type DatePickerProps = Omit<InputProps, 'type'>
/** Choose a date with the browser date control. */
export function DatePicker(props: DatePickerProps) {
  return <Input {...props} type="date" />
}
