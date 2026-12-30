import { useLocale } from './LocaleProvider'
import { useId, useRef, useState } from 'react'
import { Icon } from './Icon'
import { OptionList } from './OptionList'
import type { SelectOptionData } from './SelectOption'

/** Props for Select. */
export interface SelectProps {
  /** Options in display order. */
  options: readonly SelectOptionData[]
  /** Label for the control. */
  label: string
  /** Text displayed before a selection. */
  placeholder?: string
  /** Disable user interaction. */
  disabled?: boolean
  /** Current controlled value. */
  value?: string
  /** Initial value for uncontrolled use. */
  defaultValue?: string
  /** Called with the new value after a user edit. */
  onChange?: (value: string) => void
}

/** Props for ChoiceField. */
export interface ChoiceFieldProps extends Omit<SelectProps, 'value' | 'defaultValue' | 'onChange'> {
  /** Selected option values. */
  selected: readonly string[]
  /** Called with the activated item value. */
  onSelect: (value: string) => void
  /** Enable multiple selection. */
  multiple?: boolean
}

/** Filter and select items in a shared choice field. */
export function ChoiceField({ options, label, placeholder: customPlaceholder, disabled,
  selected, onSelect, multiple }: ChoiceFieldProps) {
  const { translate: t } = useLocale()
  const placeholder = customPlaceholder ?? t('Choose an option')
  const panelId = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const choices = options.filter(option => selected.includes(option.value))
  const visible = options.filter(option => (option.label + ' ' + (option.description ?? ''))
    .toLowerCase().includes(query.trim().toLowerCase()))

  function show() {
    if (!panel.current || !trigger.current) return
    const box = trigger.current.getBoundingClientRect()
    const menu = panel.current
    menu.showPopover()
    menu.style.width = Math.min(window.innerWidth - 24, Math.max(265, box.width)) + 'px'
    menu.style.left = Math.max(12, Math.min(box.left, window.innerWidth - menu.offsetWidth - 12)) + 'px'
    menu.style.top = (box.bottom + menu.offsetHeight + 8 < window.innerHeight
      ? box.bottom + 6 : Math.max(8, box.top - menu.offsetHeight - 6)) + 'px'
    input.current?.focus()
  }

  function close() {
    panel.current?.hidePopover()
    trigger.current?.focus()
  }

  return (
    <div className="ns-choice">
      <div className="ns-choice-header">
        <span>{label}</span>
        <span>{multiple ? choices.length : Math.max(0, options.indexOf(choices[0]) + 1)} / {options.length}</span>
      </div>
      <button type="button" ref={trigger} className="ns-choice-trigger" disabled={disabled}
        aria-label={label + ' | ' + (choices[0]?.label ?? placeholder)}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={panelId}
        onClick={() => open ? close() : show()}
        onKeyDown={event => {
          if (event.key === 'ArrowDown') { event.preventDefault(); show() }
        }}>
        <Icon name={choices[0]?.icon ?? 'layers'} size={18} />
        <span>
          {choices[0]?.label ?? placeholder}
          {choices[0]?.description && <small>{choices[0].description}</small>}
        </span>
        <Icon name="chevron-down" size={14} />
      </button>
      <div id={panelId} ref={panel} popover="auto" className="ns-choice-panel"
        onToggle={event => {
          const shown = event.currentTarget.matches(':popover-open')
          setOpen(shown)
          if (!shown) setQuery('')
        }}
        onKeyDown={event => {
          if (event.key === 'Escape') { event.preventDefault(); close() }
          if (event.target === input.current && ['ArrowDown', 'Enter'].includes(event.key)) {
            event.preventDefault()
            const option = panel.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]:enabled')
            if (event.key === 'Enter') option?.click()
            else option?.focus()
          }
        }}>
        <input ref={input} type="search" className="ns-input" aria-label={t('Filter options')}
          placeholder={t('Find an option')} value={query} onChange={event => setQuery(event.target.value)} />
        <OptionList options={visible} label={label} selected={selected} multiple={multiple}
          onSelect={value => { onSelect(value); close() }} />
      </div>
    </div>
  )
}

/** Choose one option from a list. */
export function Select({ value, defaultValue, onChange, ...props }: SelectProps) {
  const [current, setCurrent] = useState(defaultValue)
  const selected = value ?? current
  return (
    <ChoiceField {...props} selected={selected === undefined ? [] : [selected]}
      onSelect={next => {
        if (value === undefined) setCurrent(next)
        onChange?.(next)
      }} />
  )
}
