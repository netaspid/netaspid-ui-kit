import { Input } from './Input'
import type { MaskProps } from './types'
import { useMask } from './useMask'

/** Format a WWN as hexadecimal pairs. */
export function Mask(props: MaskProps) {
  const input = useMask(props)
  return <Input {...input} spellCheck={false} />
}
