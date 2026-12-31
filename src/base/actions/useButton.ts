import { useValue } from '../../hooks/useValue'
import type { ChipProps } from './types'

export function useChip({
  selected,
  defaultSelected = false,
  onSelectedChange,
  onClick,
  ...props
}: ChipProps) {
  const [pressed, change] = useValue(
    { value: selected, defaultValue: defaultSelected, onChange: onSelectedChange },
    false,
  )
  const handleClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    change(!pressed)
  }
  return { props, pressed, handleClick }
}
