import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ToggleEvent,
} from 'react'
import { usePanelPosition } from '../../hooks/usePanelPosition'
import { useRovingFocus } from '../useRovingFocus'
import type { MenuListProps, MenuProps } from './types'

export function useMenu({ items, onSelect }: MenuProps, disabled?: boolean) {
  const id = useId()
  const anchor = useRef<HTMLButtonElement>(null)
  const [start, setStart] = useState<'first' | 'last'>()
  const enabled = items.filter((item) => !item.disabled)
  const inactive = !!disabled || !enabled.length
  const initial = start && !inactive ? enabled.at(start === 'first' ? 0 : -1) : undefined

  function dismiss() {
    setStart(undefined)
  }
  function close() {
    dismiss()
    anchor.current?.focus()
  }
  function select(key: string) {
    close()
    onSelect(key)
  }
  function onContextMenu(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    setStart('first')
  }
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      event.key === 'ArrowDown' ||
      event.key === 'ArrowUp' ||
      event.key === 'ContextMenu' ||
      (event.shiftKey && event.key === 'F10')
    ) {
      event.preventDefault()
      setStart(event.key === 'ArrowUp' ? 'last' : 'first')
    }
  }
  const trigger = {
    ref: anchor,
    disabled: inactive,
    'aria-haspopup': 'menu' as const,
    'aria-controls': initial ? id : undefined,
    'aria-expanded': !!initial,
    popoverTarget: initial ? id : undefined,
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      event.preventDefault()
      setStart(initial ? undefined : 'first')
    },
    onKeyDown,
  }
  const list = initial && { id, anchor, initial, items, enabled, close, dismiss, onSelect: select }
  return { trigger, list, onContextMenu }
}

export function useMenuList({ initial, enabled, anchor, close, dismiss }: MenuListProps) {
  const panel = usePanelPosition(anchor, 'auto')
  const { bind, buttons } = useRovingFocus(enabled, 'vertical')
  const first = useRef(initial)
  useLayoutEffect(() => {
    buttons.current.get(first.current)?.focus()
  }, [buttons])
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    close()
  }
  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (
      event.relatedTarget &&
      !event.currentTarget.contains(event.relatedTarget) &&
      event.relatedTarget !== anchor.current
    )
      dismiss()
  }
  function onToggle(event: ToggleEvent<HTMLDivElement>) {
    if (event.newState === 'closed') dismiss()
  }
  return { bind, panel: { ...panel, onKeyDown, onBlur, onToggle } }
}
