import { ChoiceField } from './ChoiceField'
import type { SelectProps } from './types'
import { useSingleChoice } from './useChoice'

export function Select(props: SelectProps) {
  const selection = useSingleChoice(props)
  return <ChoiceField {...props} {...selection} />
}
