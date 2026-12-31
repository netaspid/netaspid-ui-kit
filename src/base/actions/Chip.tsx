import { Button } from './Button'
import type { ChipProps } from './types'
import { useChip } from './useButton'

/** Toggle a pressed state. */
export function Chip(options: ChipProps) {
  const { props, pressed, handleClick } = useChip(options)
  return <Button {...props} variant="secondary" aria-pressed={pressed} onClick={handleClick} />
}
