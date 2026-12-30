import { useLocale } from './LocaleProvider'
import { useId, useState, type KeyboardEvent } from 'react'
import { SelectOption, type SelectOptionData } from './SelectOption'

/** Props for OptionList. */
export interface OptionListProps {
  /** Options in display order. */
  options: readonly SelectOptionData[]
  /** Label for the control. */
  label: string
  /** Selected option values. */
  selected?: readonly string[]
  /** Enable multiple selection. */
  multiple?: boolean
  /** Called with the activated item value. */
  onSelect: (value: string) => void
}

/** Render an ordered group of selectable options. */
export function OptionList({ options, label, selected = [], multiple, onSelect }: OptionListProps) {
  const { translate: t } = useLocale()
  const id = useId()
  const [focus, setFocus] = useState<string>()
  const enabled = options.filter(option => !option.disabled)
  const active = enabled.find(option => option.value === focus)
    ?? enabled.find(option => selected.includes(option.value)) ?? enabled[0]

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (!active || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const offset = event.key === 'ArrowDown' ? 1 : -1
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1
      : (enabled.indexOf(active) + offset + enabled.length) % enabled.length
    setFocus(enabled[index].value)
    event.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled')[index]?.focus()
  }

  return (
    <div role="listbox" aria-label={label} aria-multiselectable={multiple} id={id}
      className="ns-option-list" onKeyDown={navigate}>
      {options.map(option => (
        <SelectOption {...option} key={option.value} active={active === option}
          selected={selected.includes(option.value)}
          onSelect={value => {
            setFocus(value)
            onSelect(value)
          }} />
      ))}
      {!options.length && <span role="status">{t('No matches')}</span>}
    </div>
  )
}
