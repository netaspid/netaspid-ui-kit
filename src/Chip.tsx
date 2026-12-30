import { useState } from 'react'
import { Button, type ButtonProps } from './Button'

export interface ChipProps extends Omit<ButtonProps, 'variant' | 'aria-pressed'> {
  selected?: boolean
  defaultSelected?: boolean
  onSelectedChange?: (selected: boolean) => void
}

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
