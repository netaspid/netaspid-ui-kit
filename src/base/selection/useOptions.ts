import { useId, useState, type KeyboardEvent } from 'react'
import { useFormReset } from '../../hooks/useFormReset'
import { useLocale } from '../../locale/useLocale'
import { nextIndex } from '../navigation'
import type { SearchOptions, SelectOptionData } from './types'

export function useOptionNavigation(options: readonly SelectOptionData[], selected: readonly string[]) {
  const [focus, setFocus] = useState<string>()
  const enabled = options.filter((option) => !option.disabled)
  const active =
    enabled.find((option) => option.value === focus) ??
    enabled.find((option) => selected.includes(option.value)) ??
    enabled[0]
  function move(key: string) {
    if (!active) return
    const next = nextIndex(key, enabled.indexOf(active), enabled.length)
    if (next === undefined) return
    setFocus(enabled[next].value)
    return enabled[next]
  }
  return { active, move, setFocus }
}

export function useSuggestions({
  options,
  selected,
  disabled,
  onSelect,
  resetSelection,
  onClose,
  root,
}: SearchOptions) {
  const { locale } = useLocale()
  const id = useId()
  const [query, setQuery] = useState<string>()
  const open = query !== undefined && !disabled
  const filter = query?.trim().toLocaleLowerCase(locale)
  const matches = filter
    ? options.filter((option) =>
        (option.label + ' ' + (option.description ?? '')).toLocaleLowerCase(locale).includes(filter),
      )
    : options
  const { active, move, setFocus } = useOptionNavigation(matches, selected)
  function search(text: string | undefined) {
    setFocus(undefined)
    setQuery(text)
  }
  function close() {
    search(undefined)
    onClose?.()
  }
  function commit(value: string) {
    onSelect(value)
    close()
  }
  useFormReset(root, () => {
    resetSelection()
    search(undefined)
  })
  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || disabled) return
    const key = event.key
    if (!open) {
      if (key !== 'ArrowDown' && key !== 'ArrowUp') return
      search('')
      if (key === 'ArrowUp') move('End')
    } else if (key === 'Escape') close()
    else if (key === 'Enter') {
      if (active) commit(active.value)
    } else if (key === 'ArrowUp' || key === 'ArrowDown') move(key)
    else return
    event.preventDefault()
  }
  const input = {
    'aria-expanded': open,
    'aria-controls': open ? id : undefined,
    'aria-activedescendant': open && active ? id + '-' + matches.indexOf(active) : undefined,
    onKeyDown,
  }
  const list = { id, options: matches, selected, active, onSelect: commit }
  return { open, query, search, input, list }
}
