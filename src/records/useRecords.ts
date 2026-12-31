import { useEffect, useState } from 'react'
import { toggleValue } from '../hooks/useMultiValue'
import { useLocale } from '../locale/useLocale'
import { filterRows, initialGrid } from './model'
import type { Column, GridRecord, GridState, RecordsProps } from './types'

export function useRecords(props: RecordsProps) {
  const { locale, translate: t } = useLocale()
  const [local, set] = useState(() => initialGrid(props.initialState))
  const raw = props.value ?? local
  const rows = props.rows ?? []
  const ids = new Set(rows.map((r) => r.id))
  if (ids.size !== rows.length) throw new Error(t('Grid records require unique identifiers'))
  const size = Number.isSafeInteger(props.pageSize) && props.pageSize! > 0 ? props.pageSize! : 20
  const filtered = filterRows(rows, raw, locale)
  const pages = Math.max(1, Math.ceil(filtered.length / size))
  const state = {
    ...raw,
    page: Math.min(Math.max(0, Math.floor(raw.page) || 0), pages - 1),
    selectedIds: [...new Set(raw.selectedIds.filter((id) => ids.has(id)))],
    pinnedIds: raw.pinnedIds.filter((id) => ids.has(id)),
    activeId: rows.find((row) => row.id === raw.activeId)?.id,
  }
  useEffect(() => {
    if (
      props.value === undefined &&
      (raw.selectedIds.length !== state.selectedIds.length ||
        state.activeId !== raw.activeId ||
        state.pinnedIds.length !== raw.pinnedIds.length ||
        raw.page !== state.page)
    )
      set(state)
  }, [props.value, raw, state])
  const active = filtered.find((row) => row.id === state.activeId) ?? filtered[0]
  function update(patch: Partial<GridState>) {
    const next = { ...state, ...patch }
    if (props.value === undefined) set(next)
    props.onChange?.(next)
  }
  function toggle(id: string) {
    update({
      activeId: id,
      selectedIds: toggleValue(state.selectedIds, id),
    })
  }
  function selectThrough(row: GridRecord) {
    const a = filtered.indexOf(active),
      b = filtered.indexOf(row)
    update({ selectedIds: filtered.slice(Math.min(a, b), Math.max(a, b) + 1).map((item) => item.id) })
  }
  const pin = (id: string) => update({ page: 0, pinnedIds: toggleValue(state.pinnedIds, id) })
  const selectAll = () => update({ selectedIds: filtered.map((row) => row.id) })
  const toggleColumn = (column: Column) => update({ columns: toggleValue(state.columns, column) })
  function sortBy(column: Column, stack = false) {
    const sort = stack ? state.sort : state.sort.slice(0, 1)
    const current = sort.find((s) => s.column === column)
    if (!stack || !current) {
      update({
        page: 0,
        sort: [...(stack ? sort : []), { column, direction: current?.direction === 'asc' ? 'desc' : 'asc' }],
      })
      return
    }
    update({
      page: 0,
      sort:
        current.direction === 'asc'
          ? sort.map((item) => (item === current ? { column, direction: 'desc' } : item))
          : sort.filter((item) => item !== current),
    })
  }
  const numbers = new Intl.NumberFormat(locale)
  const amount = props.currency
    ? new Intl.NumberFormat(locale, { style: 'currency', currency: props.currency })
    : numbers
  function display(row: GridRecord, column: Column) {
    if (column === 'owner' && props.owners?.[row.owner]) return props.owners[row.owner]
    if (column === 'stage' && props.stages?.[row.stage]) return props.stages[row.stage]
    if (column === 'amount') return amount.format(row.amount)
    if (column === 'pct')
      return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 }).format(
        row.pct / 100,
      )
    return typeof row[column] === 'number' ? numbers.format(row[column]) : row[column]
  }
  const page = filtered.slice(state.page * size, (state.page + 1) * size)
  return {
    props,
    rows,
    active,
    locale,
    t,
    state,
    page,
    pages,
    filtered,
    update,
    toggle,
    pin,
    selectAll,
    selectThrough,
    toggleColumn,
    sortBy,
    display,
    selected: rows.filter((row) => state.selectedIds.includes(row.id)),
  }
}
