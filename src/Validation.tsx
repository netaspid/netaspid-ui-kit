import { useState } from 'react'
import { Input, type InputProps } from './Input'

export interface ValidationProps extends Omit<InputProps, 'error' | 'action' | 'value' | 'defaultValue'> {
  validate: (value: string) => string | undefined
  defaultValue?: string
}
export function Validation({ validate, defaultValue = '', onChange, ...props }: ValidationProps) {
  const [value, setValue] = useState(defaultValue)
  return (
    <Input {...props} value={value} error={validate(value)}
      onChange={event => { setValue(event.target.value); onChange?.(event) }} />
  )
}
