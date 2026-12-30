import { Input, type InputProps } from './Input'

export interface MaskProps extends Omit<InputProps, 'type' | 'value' | 'defaultValue' | 'onChange'> {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
}

function formatWWN(value: string) {
  const digits = value.replace(/[^0-9a-f]/gi, '').toUpperCase().slice(0, 16)
  return digits.match(/.{1,2}/g)?.join(':') ?? ''
}

export function Mask({ value, defaultValue, onChange, ...props }: MaskProps) {
  return (
    <Input {...props} spellCheck={false} value={value === undefined ? undefined : formatWWN(value)}
      defaultValue={defaultValue === undefined ? undefined : formatWWN(defaultValue)}
      onChange={event => {
        const input = event.target
        const preceding = input.value.slice(0, input.selectionStart ?? 0)
        const caret = formatWWN(preceding).length
        input.value = formatWWN(input.value)
        input.setSelectionRange(caret, caret)
        onChange?.(input.value)
      }} />
  )
}
