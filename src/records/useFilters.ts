import { useState } from 'react'
import { fields } from './model'
import type { GridState, RecordsProps, Rule } from './types'
import { useRecords } from './useRecords'

export function useFilterBuilder(props: RecordsProps) {
  const m = useRecords(props)
  const [rule, set] = useState<Rule>({ column: 'name', operator: 'contains', value: '' })
  const setColumn = (e: React.ChangeEvent<HTMLSelectElement>) =>
    set({ ...rule, column: fields[e.target.selectedIndex] })
  const setOperator = (e: React.ChangeEvent<HTMLSelectElement>) =>
    set({ ...rule, operator: e.target.value as Rule['operator'] })
  const setValue = (e: React.ChangeEvent<HTMLInputElement>) => set({ ...rule, value: e.target.value })
  const add = () => m.update({ filters: [...m.state.filters, rule], page: 0 })
  const reset = () => set({ column: 'name', operator: 'contains', value: '' })
  const remove = (i: number) =>
    m.update({ filters: m.state.filters.filter((_, index) => index !== i), page: 0 })
  return { m, rule, setColumn, setOperator, setValue, add, reset, remove }
}

export function useSavedViews(props: RecordsProps) {
  const m = useRecords(props)
  const [name, set] = useState('')
  const [views, save] = useState(new Map<string, GridState>())
  const storeView = () => save(new Map(views).set(name, m.state))
  return { m, name, set, views, storeView }
}
