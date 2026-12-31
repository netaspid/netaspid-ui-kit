import { useRef, type ChangeEvent, type FocusEvent, type KeyboardEvent } from 'react'
import { useValue } from '../../hooks/useValue'
import { useLocale } from '../../locale/useLocale'
import type { AutocompleteProps, ChoiceFieldProps, SelectOptionData, SelectProps } from './types'
import { useSuggestions } from './useOptions'

export function useSingleChoice(props: SelectProps) {
  const [value, onSelect, resetSelection] = useValue<string | undefined, string>(props, undefined)
  const selected = value === undefined ? [] : [value]
  return { selected, onSelect, resetSelection }
}

export function useAutocomplete(props: AutocompleteProps) {
  const root = useRef<HTMLDivElement>(null)
  const selection = useSingleChoice(props)
  const { query, open, search, input, list } = useSuggestions({ ...props, ...selection, root })
  const choice = props.options.find((option) => option.value === selection.selected[0])
  function onChange(event: ChangeEvent<HTMLInputElement>) {
    const text = event.currentTarget.value
    search(text)
    props.onInputChange?.(text)
  }
  return {
    root,
    selected: selection.selected,
    open,
    list,
    input: {
      ...input,
      value: open ? query : (choice?.label ?? ''),
      onChange,
      onBlur: () => search(undefined),
      onFocus: (event: FocusEvent<HTMLInputElement>) => event.currentTarget.select(),
    },
  }
}

export function useChoiceField(props: ChoiceFieldProps) {
  const { translate: t } = useLocale()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const filterRef = useRef<HTMLInputElement>(null)
  const { open, query, search, input, list } = useSuggestions({
    ...props,
    root,
    onClose: () => trigger.current?.focus(),
  })
  const choices = selectedOptions(props.options, props.selected)
  const first = choices[0]
  const title = first?.label ?? props.placeholder ?? t('Choose an option')
  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) search(undefined)
  }
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      search('')
    }
  }
  return {
    root,
    onBlur,
    first,
    title,
    position: props.multiple ? choices.length : props.options.indexOf(first) + 1,
    trigger: { ref: trigger, onClick: () => search(open ? undefined : ''), onKeyDown },
    input: {
      ...input,
      ref: filterRef,
      value: query,
      onChange: (event: ChangeEvent<HTMLInputElement>) => search(event.target.value),
    },
    list: { ...list, filterRef },
    open,
  }
}

export function selectedOptions(options: readonly SelectOptionData[], selected: readonly string[]) {
  return options.filter((option) => selected.includes(option.value))
}
