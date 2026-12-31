import { Button } from '../base/actions/Button'
import { Checkbox } from '../base/fields/Checkbox'
import { Input } from '../base/fields/Input'
import { Collection, Table } from './Grid'
import { fields, group } from './model'
import type { RecordsProps } from './types'
import { useFilterBuilder, useSavedViews } from './useFilters'
import { useRecords } from './useRecords'

export function FilterBuilder(props: RecordsProps) {
  const { m, rule, setColumn, setOperator, setValue, add, reset, remove } = useFilterBuilder(props)
  const tools = (
    <div className="ns-row">
      <select aria-label={m.t('Column')} className="ns-input" value={rule.column} onChange={setColumn}>
        {fields.map((key) => (
          <option key={key} value={key}>
            {m.t(key)}
          </option>
        ))}
      </select>
      <select aria-label={m.t('Condition')} className="ns-input" value={rule.operator} onChange={setOperator}>
        {['contains', 'equals', 'greater', 'less'].map((key) => (
          <option key={key} value={key}>
            {m.t(key)}
          </option>
        ))}
      </select>
      <Input label={m.t('Value')} value={rule.value} onChange={setValue} />
      <Button onClick={add}>{m.t('Apply')}</Button>
      <Button onClick={reset}>{m.t('Cancel')}</Button>
      {m.state.filters.map((filter, i) => (
        <Button key={i} variant="secondary" onClick={() => remove(i)}>
          {m.t('Remove')} {m.t(filter.column)} {m.t(filter.operator)} {filter.value}
        </Button>
      ))}
    </div>
  )
  return (
    <Collection model={m} title="Filter conditions" tools={tools}>
      <Table model={m} />
    </Collection>
  )
}

export function ColumnChooser(props: RecordsProps) {
  const m = useRecords(props)
  const { columns } = m.state
  return (
    <Collection
      model={m}
      title="Choose columns"
      tools={
        <div className="ns-row">
          {fields.map((key) => (
            <Checkbox
              key={key}
              label={m.t(key)}
              checked={columns.includes(key)}
              disabled={columns.length === 1 && columns.includes(key)}
              onChange={() => m.toggleColumn(key)}
            />
          ))}
        </div>
      }
    >
      <Table model={m} />
    </Collection>
  )
}

export function SavedViews(props: RecordsProps) {
  const { m, name, set, views, storeView } = useSavedViews(props)
  const tools = (
    <div className="ns-row">
      <Input label={m.t('View name')} value={name} onChange={(e) => set(e.target.value)} />
      <Button disabled={!name} onClick={storeView}>
        {m.t('Save')}
      </Button>
      {[...views].map(([key, state]) => (
        <Button key={key} onClick={() => m.update(state)}>
          {key}
        </Button>
      ))}
    </div>
  )
  return (
    <Collection model={m} title="Saved views" tools={tools}>
      <Table model={m} />
    </Collection>
  )
}

export function FacetBrowser(props: RecordsProps) {
  const m = useRecords(props)
  const tools = (
    <div className="ns-row">
      <Button onClick={() => m.update({ filters: [], page: 0 })}>{m.t('All')}</Button>
      {group(m.rows, 'stage').map(([key, rows]) => (
        <Button
          key={key}
          variant="secondary"
          onClick={() =>
            m.update({ filters: [{ column: 'stage', operator: 'equals', value: String(key) }], page: 0 })
          }
        >
          {m.display(rows[0], 'stage')} ({rows.length})
        </Button>
      ))}
    </div>
  )
  return (
    <Collection model={m} title="Stages" tools={tools}>
      <Table model={m} />
    </Collection>
  )
}

export function SortStack(props: RecordsProps) {
  const m = useRecords(props)
  const { sort } = m.state
  const tools = (
    <div className="ns-row">
      {fields.map((column) => {
        const current = sort.find((s) => s.column === column)
        return (
          <Button key={column} variant="secondary" onClick={() => m.sortBy(column, true)}>
            {m.t(column)} {current && sort.indexOf(current) + 1 + (current.direction === 'asc' ? ' ↑' : ' ↓')}
          </Button>
        )
      })}
    </div>
  )
  return (
    <Collection model={m} title="Sort by" tools={tools}>
      <Table model={m} />
    </Collection>
  )
}
