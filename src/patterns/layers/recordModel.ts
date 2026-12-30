import type { Runtime } from '../runtime'
import type { Row, GridState } from '../model'
import { esc } from './surface'

export function createRecordModel(runtime: Runtime) {
  const { msg, locale, props, searchMatch } = runtime.surface
  const owners = [msg("Anna Belova"), msg("Ilya Mironov"), msg("Lev Orlov"), msg("Mira Lee")]
  const formatAmount = (v: number) => v.toLocaleString(locale).replaceAll(' ', '\u00a0') + '\u00a0₽'
  const totalAmount = (rows: Row[]) => rows.reduce((a, b) => a + b.amount, 0)
  function getRows() {
    return (props.rows ?? []).map((row, index) => ({
      ...row,
      id: index,
      ref: esc(row.id),
      ic: row.ic ?? 'folder',
    }))
  }
  const columnLabels = [msg("Object"), msg("Phase"), msg("Responsible"), msg("Budget"), msg("Progress"), msg("Deadline")]
  const createGridState = (n: string, src = 0): GridState => ({
    src,
    rows: getRows(),
    sort: -1,
    sign: 1,
    id: 0,
    sel: n === 'BulkActions' || n === 'SelectionSummary' ? [0, 2].filter(i => i < (props.rows?.length ?? 0)) : [],
    open: [0],
    pins: [],
    query: '',
    mode: 0,
    rule: n === 'FilterBuilder' ? [{ key: 0, op: 0, num: 150000 }] : [],
    or: 0,
    tab: 0,
    stage: 0,
    columns: [1, 2, 3, 4, 5],
    hide: [],
    page: 0,
    edit: -1,
    history: [],
    panel:
      n === 'FilterBuilder'
        ? 'filter'
        : n === 'ColumnChooser'
          ? 'columns'
          : n === 'Details' || n === 'MasterDetail'
            ? 'detail'
            : '',
    actor: 1,
    view: null,
    first: Math.min(1, Math.max(0, (props.rows?.length ?? 0) - 1)),
    last: Math.min(3, Math.max(0, (props.rows?.length ?? 0) - 1)),
    day: 14,
    mapping: [0, 1, 2],
    confirmed: false,
  })
  const recordStates: Record<string, GridState> = {}
  const getGridState = (n: string): GridState => (recordStates[n] ??= createGridState(n))
  const filterAndSort = (s: GridState, n: string) => {
    let a = s.rows.filter(
      (r) =>
        searchMatch(r.name + ' ' + r.ref + ' ' + owners[r.owner], s.query) &&
        (!s.stage || s.stage === r.stage + 1) &&
        (!s.rule.length ||
          s.rule[s.or ? 'some' : 'every']((f) => {
            const v = [r.amount, r.pct, r.date][f.key]
            return [v >= +f.num, v <= +f.num, v === +f.num][f.op]
          })),
    )
    if (n === 'FacetBrowser' && s.mode) a = a.filter((r) => r.owner === s.mode - 1)
    if (n === 'SortStack') a.sort((x, y) => x.stage - y.stage || (y.amount - x.amount) * (s.mode ? -1 : 1))
    else if (s.sort >= 0)
      a.sort((x, y) => {
        const f = (['name', 'stage', 'owner', 'amount', 'pct', 'date'] as const)[s.sort]
        return s.sign * (f === 'name' ? x.name.localeCompare(y.name, locale) : x[f] - y[f])
      })
    if (n === 'PinnedRows') a.sort((a, b) => Number(s.pins.includes(b.id)) - Number(s.pins.includes(a.id)))
    return a
  }
  return { getGridState, recordStates, owners, columnLabels, formatAmount, filterAndSort, totalAmount, getRows, createGridState }
}
