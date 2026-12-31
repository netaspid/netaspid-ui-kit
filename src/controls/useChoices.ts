import { useState } from 'react'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { Choices, FilterConditionProps, MultiChoiceProps } from './types'
import { orderedKeys } from './values'

export function useCheckGroup(props: MultiChoiceProps) {
  const [selection, change] = useValue<readonly string[]>(props, [])
  const count = props.options.filter((k) => selection.includes(k)).length
  const setMixed = (node: HTMLInputElement | null) => {
    if (node) node.indeterminate = count > 0 && count < props.options.length
  }
  const toggleAll = () => change(count === props.options.length ? [] : props.options)
  return { selection, change, count, setMixed, toggleAll }
}

export function useReorder(props: MultiChoiceProps) {
  const [order, change] = useValue<readonly string[]>(props, props.options)
  const items = orderedKeys(props.options, order)
  function move(from: number, to: number) {
    const next = [...items]
    next.splice(to, 0, ...next.splice(from, 1))
    change(next)
  }
  const dragStart = (key: string) => (e: React.DragEvent<HTMLLIElement>) =>
    e.dataTransfer.setData('text/plain', key)
  const dragOver = (e: React.DragEvent<HTMLLIElement>) => e.preventDefault()
  const drop = (i: number) => (e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault()
    const from = items.indexOf(e.dataTransfer.getData('text/plain'))
    if (from >= 0 && from !== i) move(from, i)
  }
  return { items, move, dragStart, dragOver, drop }
}

export function useSteps(props: Choices) {
  const [selected, change] = useValue(props, props.options[0] ?? '')
  const i = props.options.indexOf(selected)

  return { selected, change, i }
}

export function useSuggestion(props: Choices) {
  const [text, change] = useValue(props, '')
  const [visible, show] = useState(false)
  const word = text.split(/\s/).at(-1) ?? ''
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') show(false)
  }
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    change(e.target.value)
    show(true)
  }
  const insert = (x: string) => {
    change(text.slice(0, text.length - word.length) + '@' + x + ' ')
    show(false)
  }
  const { locale } = useLocale()
  const prefix = word.replace(/^@/, '').toLocaleLowerCase(locale)
  const matches = props.options.filter((x) => x.toLocaleLowerCase(locale).includes(prefix))
  return { text, visible, matches, onKeyDown, onChange, insert }
}

export function useFilterList(props: Choices) {
  const { locale, translate: t } = useLocale()
  const [query, set] = useState('')
  const choices = props.options.filter((item) =>
    item.toLocaleLowerCase(locale).includes(query.toLocaleLowerCase(locale)),
  )

  return { t, query, set, choices }
}

export function useFilterCondition(props: FilterConditionProps) {
  const [rule, change] = useValue(props, {
    field: props.options[0] ?? '',
    operator: props.operators[0] ?? '',
    value: '',
  })
  return {
    rule,
    setField: (field: string) => change({ ...rule, field }),
    setOperator: (operator: string) => change({ ...rule, operator }),
    setValue: (e: React.ChangeEvent<HTMLInputElement>) => change({ ...rule, value: e.target.value }),
  }
}
