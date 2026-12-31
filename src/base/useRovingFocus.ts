import { useRef, type KeyboardEvent } from 'react'
import { nextIndex } from './navigation'

/** Order and eligibility come from the items. Refs only transfer keyboard focus. */
export function useRovingFocus<T>(
  items: readonly T[],
  axis: 'horizontal' | 'vertical',
  onMove?: (item: T) => void,
) {
  const buttons = useRef(new Map<T, HTMLButtonElement>())
  function bind(item: T) {
    return {
      ref(node: HTMLButtonElement | null) {
        if (node) buttons.current.set(item, node)
        else buttons.current.delete(item)
      },
      onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
        const index = nextIndex(event.key, items.indexOf(item), items.length, axis)
        if (index === undefined) return
        event.preventDefault()
        const next = items[index]
        buttons.current.get(next)?.focus()
        onMove?.(next)
      },
    }
  }
  return { bind, buttons }
}
