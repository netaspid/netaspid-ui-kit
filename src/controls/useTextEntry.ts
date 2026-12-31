import { useState, type ClipboardEvent } from 'react'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { DigitsProps, TextEntryProps, TextField } from './types'

export function useTextEntry(props: TextEntryProps) {
  const { required } = props
  const [value, change] = useValue(props, '')
  const [invalid, set] = useState(false)
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    set(!event.target.validity.valid)
    change(event.target.value)
  }
  const clear = () => {
    set(Boolean(required))
    change('')
  }
  const { translate: t } = useLocale()
  const error = props.validate?.(value) ?? (invalid ? t('Invalid value') : undefined)
  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => set(!event.target.validity.valid)
  return { value, error, handleBlur, handleChange, clear }
}

export function useDigits(props: DigitsProps) {
  const [value, change] = useValue(props, '')
  const { label, length = 6, keypad, disabled, name } = props
  const update = (s: string) => change(s.replace(/\D/g, '').slice(0, length))
  const paste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    update(e.clipboardData.getData('text'))
  }
  return {
    value,
    label,
    length,
    keypad,
    disabled,
    name,
    update,
    paste,
    append: (key: string) => update(value + key),
    erase: () => update(value.slice(0, -1)),
  }
}

export function useAddressValidation(props: TextField) {
  const { translate: t } = useLocale()
  return (value: string) => {
    const parts = value.split('.')
    if (value && (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part) || Number(part) > 255)))
      return t('Invalid address')
    return props.validate?.(value)
  }
}
