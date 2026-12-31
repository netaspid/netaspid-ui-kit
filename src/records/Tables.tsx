import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { Collection, PickRow, Table } from './Grid'
import { group, hierarchy, total } from './model'
import type { GridRecord, RecordsProps } from './types'
import { useRecords } from './useRecords'
import { useVirtualTable } from './useVirtualTable'

export function List(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="List">
      {group(m.page, 'stage').map(([key, rows]) => (
        <fieldset key={key}>
          <legend>{m.display(rows[0], 'stage')}</legend>
          {rows.map((row) => (
            <PickRow key={row.id} model={m} row={row} />
          ))}
        </fieldset>
      ))}
    </Collection>
  )
}

export function VirtualTable(props: RecordsProps) {
  const { m, onScroll, height, start } = useVirtualTable(props)
  return (
    <Collection model={m} title="Virtual table">
      <div
        role="list"
        className="ns-scroll"
        style={{ maxHeight: height * 6 }}
        tabIndex={0}
        onScroll={onScroll}
      >
        <div
          role="presentation"
          style={{ height: m.page.length * height, paddingTop: start * height, boxSizing: 'border-box' }}
        >
          {m.page.slice(start, start + 10).map((r, i) => (
            <div
              className="ns-row"
              role="listitem"
              key={r.id}
              aria-posinset={start + i + 1}
              aria-setsize={m.page.length}
              style={{ height, overflow: 'auto' }}
            >
              <PickRow model={m} row={r} />
              {m.state.columns.map((key) => (
                <span key={key}>{m.display(r, key)}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Collection>
  )
}

export function TreeGrid(props: RecordsProps) {
  const m = useRecords(props)
  const { roots, childrenOf } = hierarchy(m.page)
  const branch = (row: GridRecord, seen: string[]): React.ReactNode => {
    const children = childrenOf(row, seen)
    return (
      <li key={row.id}>
        <PickRow model={m} row={row} />
        {children.length > 0 && (
          <details open>
            <summary>
              {m.t('Children')} · {total(m, children)}
            </summary>
            <ul>{children.map((r) => branch(r, [...seen, row.id]))}</ul>
          </details>
        )}
      </li>
    )
  }

  return (
    <Collection model={m} title="Hierarchy">
      <ul>{roots.map((r) => branch(r, []))}</ul>
    </Collection>
  )
}

export function EmptyState(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection
      model={m}
      title="Search results"
      tools={
        <Button onClick={() => m.update({ query: '', filters: [], page: 0 })}>{m.t('Reset filters')}</Button>
      }
    >
      <Table model={m} />
    </Collection>
  )
}

export function GroupedRows(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Groups">
      {group(m.page, 'stage').map(([key, rows]) => (
        <details key={key} open>
          <summary>
            {m.display(rows[0], 'stage')} · {total(m, rows)}
          </summary>
          <Table model={m} rows={rows} />
        </details>
      ))}
    </Collection>
  )
}

export function TransposedGrid(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Fields">
      <div className="ns-scroll">
        <table>
          <thead>
            <tr>
              <th>{m.t('Column')}</th>
              {m.page.map((r) => (
                <th key={r.id}>
                  <PickRow model={m} row={r} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {m.state.columns.map((k) => (
              <tr key={k}>
                <th scope="row">{m.t(k)}</th>
                {m.page.map((r) => (
                  <td key={r.id}>{m.display(r, k)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Collection>
  )
}

export function ProgressTable(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Progress">
      <Table
        model={m}
        cell={(r, k) => (k === 'pct' ? <Progress label={r.name} value={r.pct} /> : undefined)}
      />
    </Collection>
  )
}
