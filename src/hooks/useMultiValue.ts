import type { Editable } from './types'
import { useValue } from './useValue'

export function toggleValue<T>(items: readonly T[], item: T) {
  return items.includes(item) ? items.filter((key) => key !== item) : [...items, item]
}

export function useMultiValue<T>(props: Editable<readonly T[], T[]>) {
  const [selected, change, resetSelection] = useValue<readonly T[], T[]>(props, [])
  const toggle = (item: T) => change(toggleValue(selected, item))
  return { selected, toggle, resetSelection }
}
