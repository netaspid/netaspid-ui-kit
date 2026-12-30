import { useState } from 'react'
import { ChoiceField, type SelectProps } from './Select'
import { Tag } from './Tag'

export interface MultiSelectProps extends Omit<SelectProps, 'value' | 'defaultValue' | 'onChange'> {
  value?: readonly string[]
  defaultValue?: readonly string[]
  onChange?: (values: string[]) => void
}

export function MultiSelect({ value, defaultValue = [], onChange, ...props }: MultiSelectProps) {
  const [current, setCurrent] = useState(defaultValue)
  const selected = value ?? current
  function toggle(key: string) {
    const next = selected.includes(key) ? selected.filter(item => item !== key) : [...selected, key]
    if (value === undefined) setCurrent(next)
    onChange?.(next)
  }
  return (
    <div className="ns-multi-select">
      <ChoiceField {...props} multiple selected={selected} onSelect={toggle} />
      <div>
        {props.options.filter(option => selected.includes(option.value)).map(option => (
          <Tag key={option.value} disabled={props.disabled || option.disabled} onRemove={() => toggle(option.value)}>
            {option.label}
          </Tag>
        ))}
      </div>
    </div>
  )
}
