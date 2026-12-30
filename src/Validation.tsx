import { useState } from 'react'
import { Input, type InputProps } from './Input'

/** Props for Validation. */
export interface ValidationProps extends Omit<InputProps, 'error' | 'action' | 'value' | 'defaultValue'> {
  /** Return a validation message for invalid input or undefined for valid input. */
  validate: (value: string) => string | undefined
  /** Initial value for uncontrolled use. */
  defaultValue?: string
}
/** Validate input as the user types. */
export function Validation({ validate, defaultValue = '', onChange, ...props }: ValidationProps) {
  const [value, setValue] = useState(defaultValue)
  return (
    <Input {...props} value={value} error={validate(value)}
      onChange={event => { setValue(event.target.value); onChange?.(event) }} />
  )
}
