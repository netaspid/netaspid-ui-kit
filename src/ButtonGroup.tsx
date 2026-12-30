import { useState, type KeyboardEvent } from 'react'
import { Button, type ButtonSize } from './Button'

/** One choice in a button group. */
export interface ButtonGroupOption {
  /** Unique identifier for this option. */
  value: string
  /** Label for the control. */
  label: string
  /** Disable user interaction. */
  disabled?: boolean
}

/** Props for ButtonGroup. */
export interface ButtonGroupProps {
  /** Options in display order. */
  options: readonly ButtonGroupOption[]
  /** Label for the control. */
  label: string
  /** Control height. The current density sets the default. */
  size?: ButtonSize
  /** Current controlled value. */
  value?: string
  /** Initial value for uncontrolled use. */
  defaultValue?: string
  /** Called with the new value after a user edit. */
  onChange?: (value: string) => void
}

/** Select one option using buttons and arrow keys. */
export function ButtonGroup({ options, label, size, value, defaultValue, onChange }: ButtonGroupProps) {
  const [selected, setSelected] = useState(defaultValue)
  const active = options.find(item => item.value === (value ?? selected) && !item.disabled)
    ?? options.find(item => !item.disabled)

  function select(next: string) {
    if (next === active?.value) return
    if (value === undefined) setSelected(next)
    onChange?.(next)
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled'))
    const index = buttons.indexOf(event.target as HTMLButtonElement)
    if (index < 0) return
    event.preventDefault()
    const offset = event.key === 'ArrowLeft' ? -1 : 1
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : (index + offset + buttons.length) % buttons.length
    buttons[next].focus()
    buttons[next].click()
  }

  return (
    <div role="group" aria-label={label} className="ns-button-group" onKeyDown={navigate}>
      {options.map(item => (
        <Button key={item.value} variant="ghost" size={size} disabled={item.disabled}
          aria-pressed={item === active} tabIndex={item === active ? 0 : -1}
          onClick={() => select(item.value)}>
          {item.label}
        </Button>
      ))}
    </div>
  )
}
