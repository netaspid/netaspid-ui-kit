import type { ChangeEvent } from 'react'
import { useResetRef } from '../../hooks/useFormReset'
import { useValue } from '../../hooks/useValue'
import type { InputValueOptions } from './types'

export function useInputValue<T extends string | number>(
  { value, defaultValue, ref, onChange }: InputValueOptions<T>,
  fallback: T,
  read: (input: HTMLInputElement) => T,
) {
  const [current, change, reset] = useValue({ value, defaultValue }, fallback)
  const inputRef = useResetRef(ref, reset)
  function edit(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    change(read(input))
    onChange?.(event)
  }
  return { ref: inputRef, value: current, onChange: edit }
}
