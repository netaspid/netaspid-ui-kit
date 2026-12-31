import type { Column, ExportFile, GridRecord, GridState, Records } from './types'

export const fields = ['id', 'name', 'stage', 'owner', 'amount', 'pct', 'date'] as const

export function initialGrid(state?: Partial<GridState>): GridState {
  return {
    query: '',
    page: 0,
    sort: [],
    columns: fields,
    filters: [],
    selectedIds: [],
    pinnedIds: [],
    ...state,
  }
}

export function csv(rows: readonly GridRecord[], keys: readonly Column[]): ExportFile {
  function cell(value: string | number) {
    return '"' + String(value).replaceAll('"', '""') + '"'
  }
  return {
    name: 'records.csv',
    type: 'text/csv;charset=utf-8',
    content: [
      keys.map(cell).join(','),
      ...rows.map((row) => keys.map((key) => cell(row[key])).join(',')),
    ].join('\r\n'),
  }
}

export function filterRows(rows: readonly GridRecord[], state: GridState, locale: string) {
  const match = (a: string | number, b: string) =>
    String(a).toLocaleLowerCase(locale).includes(b.toLocaleLowerCase(locale))
  const collator = new Intl.Collator(locale, { numeric: true })
  const pins = new Set(state.pinnedIds)
  return rows
    .filter(
      (row) =>
        fields.some((key) => match(row[key], state.query)) &&
        state.filters.every(({ column, operator, value }) => {
          const actual = row[column]
          if (operator === 'contains') return match(actual, value)
          if (operator === 'equals') return String(actual) === value
          return operator === 'greater' ? Number(actual) > Number(value) : Number(actual) < Number(value)
        }),
    )
    .sort((a, b) => {
      const priority = Number(pins.has(b.id)) - Number(pins.has(a.id))
      if (priority) return priority
      for (const { column, direction } of state.sort) {
        const left = a[column],
          right = b[column]
        const diff =
          typeof left === 'number' && typeof right === 'number'
            ? left - right
            : collator.compare(String(left), String(right))
        if (diff) return direction === 'asc' ? diff : -diff
      }
      return 0
    })
}

export function group(rows: readonly GridRecord[], key: 'stage' | 'owner' | 'date' | 'name') {
  const groups = new Map<string | number, GridRecord[]>()
  for (const row of rows) groups.set(row[key], [...(groups.get(row[key]) ?? []), row])
  return [...groups]
}

export function total(model: Records, rows: readonly GridRecord[]) {
  return rows.reduce((sum, r) => sum + r.amount, 0).toLocaleString(model.locale)
}

export function changedFields(before: GridRecord, after: GridRecord) {
  return fields.filter((key) => before[key] !== after[key])
}

export function byDate(rows: readonly GridRecord[]) {
  return group(rows, 'date').sort(([a], [b]) => Number(a) - Number(b))
}

export function hierarchy(rows: readonly GridRecord[]) {
  const ids = new Set(rows.map((r) => r.id))
  const roots = rows.filter((row) => !row.parentId || !ids.has(row.parentId))
  const childrenOf = (row: GridRecord, seen: readonly string[]) =>
    rows.filter((r) => r.parentId === row.id && !seen.includes(r.id))
  return { roots: roots.length ? roots : rows, childrenOf }
}

export function recordsFile({ filtered, state }: Records) {
  const rows = filtered.map((row) => Object.fromEntries(state.columns.map((key) => [key, row[key]])))
  return { name: 'records.json', type: 'application/json', content: JSON.stringify(rows) }
}
