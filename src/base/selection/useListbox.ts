import { useId, useLayoutEffect } from 'react'
import { usePanelPosition } from '../../hooks/usePanelPosition'
import { useRovingFocus } from '../useRovingFocus'
import type { ListboxProps, OptionListProps, SelectionInputsProps, SuggestionPanelProps } from './types'
import { useOptionNavigation } from './useOptions'

export function useListbox({ active, options, virtual, onFocusOption }: ListboxProps) {
  const { buttons, bind } = useRovingFocus(
    options.filter((item) => !item.disabled),
    'vertical',
    (item) => onFocusOption?.(item.value),
  )
  useLayoutEffect(() => {
    if (virtual && active) buttons.current.get(active)?.scrollIntoView?.({ block: 'nearest' })
  }, [buttons, active, virtual])
  const onMouseDown = virtual ? (event: React.MouseEvent) => event.preventDefault() : undefined
  return { bind, onMouseDown }
}

export function useOptionList(props: OptionListProps) {
  const id = useId()
  const { active, setFocus } = useOptionNavigation(props.options, props.selected ?? [])
  function onSelect(value: string) {
    setFocus(value)
    props.onSelect(value)
  }
  return { id, active, onSelect, onFocusOption: setFocus }
}

export function useSuggestionPanel({ anchor, filterRef }: SuggestionPanelProps) {
  const panel = usePanelPosition(anchor, 'manual', 265)
  useLayoutEffect(() => {
    filterRef?.current?.focus()
  }, [filterRef])
  return panel
}

export function submittedKeys({ name, disabled, selected, options }: SelectionInputsProps) {
  if (!name || disabled) return []
  return selected.filter((value) => options.some((item) => item.value === value && !item.disabled))
}
