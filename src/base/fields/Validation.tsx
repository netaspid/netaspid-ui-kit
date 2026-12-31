import { Input } from './Input'
import type { ValidationProps } from './types'
import { useValidation } from './useFields'

export function Validation(options: ValidationProps) {
  const { props, text, inputRef, handleChange, error } = useValidation(options)
  return <Input {...props} ref={inputRef} value={text} error={error} onChange={handleChange} />
}
