import { useState } from 'react'
import { Button, type ButtonProps } from './Button'

/** Props for Chip. */
export interface ChipProps extends Omit<ButtonProps, 'variant' | 'aria-pressed'> {
  /** Controlled pressed state. */
  selected?: boolean
  /** Initial pressed state. Defaults to false. */
  defaultSelected?: boolean
  /** Called with the next pressed state. */
  onSelectedChange?: (selected: boolean) => void
}

/** Toggle a pressed state. */
export function Chip({ selected, defaultSelected = false, onSelectedChange, onClick, ...props }: ChipProps) {
  const [checked, setChecked] = useState(defaultSelected)
  const pressed = selected ?? checked
  return (
    <Button {...props} variant="secondary" aria-pressed={pressed} onClick={event => {
      onClick?.(event)
      if (event.defaultPrevented) return
      if (selected === undefined) setChecked(!pressed)
      onSelectedChange?.(!pressed)
    }} />
  )
}
