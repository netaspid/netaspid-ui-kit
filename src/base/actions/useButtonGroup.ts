import { useValue } from '../../hooks/useValue'
import { useRovingFocus } from '../useRovingFocus'
import type { ButtonGroupOption, ButtonGroupProps } from './types'

export function useButtonGroup(props: ButtonGroupProps) {
  const [selected, change] = useValue<string | undefined, string>(props, undefined)
  const enabled = props.options.filter((item) => !item.disabled)
  const active = enabled.find((item) => item.value === selected) ?? enabled[0]
  function select(item: ButtonGroupOption) {
    if (item !== active) change(item.value)
  }
  const { bind } = useRovingFocus(enabled, 'horizontal', select)
  return { active, select, bind }
}
