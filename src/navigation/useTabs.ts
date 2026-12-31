import { useId } from 'react'
import { useRovingFocus } from '../base/useRovingFocus'
import { useValue } from '../hooks/useValue'
import type { Navigation } from './types'

export function useTabs(props: Navigation) {
  const id = useId()
  const [selected, change] = useValue(props, props.items[0]?.id ?? '')
  const active = Math.max(
    0,
    props.items.findIndex((item) => item.id === selected),
  )
  const { bind } = useRovingFocus(props.items, 'horizontal', (item) => change(item.id))
  return { id, active, change, bind }
}
