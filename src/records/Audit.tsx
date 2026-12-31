import { Collection, PickRow, Table } from './Grid'
import { changedFields, group } from './model'
import type { RecordsProps } from './types'
import { useRecords } from './useRecords'

export function Timeline(props: RecordsProps) {
  const m = useRecords({
    ...props,
    initialState: { sort: [{ column: 'date', direction: 'asc' }], ...props.initialState },
  })
  return (
    <Collection model={m} title="Timeline">
      <ol>
        {m.page.map((r) => (
          <li key={r.id}>
            <strong>{m.display(r, 'date')}</strong> <PickRow model={m} row={r} /> {m.display(r, 'stage')}
          </li>
        ))}
      </ol>
    </Collection>
  )
}

export function LogViewer(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Event log">
      <div role="log">
        {m.page.map((r) => (
          <div className="ns-row" key={r.id}>
            <code>
              {r.id} · {r.date}
            </code>
            <PickRow model={m} row={r} />
          </div>
        ))}
      </div>
    </Collection>
  )
}

export function RowDiff(props: RecordsProps) {
  const m = useRecords(props)
  const [left, right] = m.selected
  return (
    <Collection model={m} title="Compare records">
      <Table model={m} />
      {left &&
        right &&
        changedFields(left, right).map((k) => (
          <div key={k}>
            {m.t(k)} <del>{m.display(left, k)}</del> <ins>{m.display(right, k)}</ins>
          </div>
        ))}
    </Collection>
  )
}

export function AuditTrail(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Change history">
      <Table model={m} />
      <ol>
        {props.history
          ?.filter((edit) => edit.after.id === m.active?.id)
          .map(({ before, after }, i) => (
            <li key={i}>
              {changedFields(before, after).map((k) => (
                <div key={k}>
                  {m.t(k)} <del>{before[k]}</del> <ins>{after[k]}</ins>
                </div>
              ))}
            </li>
          ))}
      </ol>
    </Collection>
  )
}

export function DataQuality(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Data quality">
      <Table
        model={m}
        extra={(r) =>
          m.t(
            !r.name.trim() ||
              !Number.isFinite(r.amount) ||
              !(r.pct >= 0 && r.pct <= 100) ||
              !(r.date >= 1 && r.date <= 31)
              ? 'Invalid'
              : 'Valid',
          )
        }
      />
    </Collection>
  )
}

export function Deduplication(props: RecordsProps) {
  const m = useRecords(props)
  const names = group(m.rows, 'name')
  return (
    <Collection model={m} title="Matching names">
      <Table model={m} extra={(r) => names.find(([key]) => key === r.name)?.[1].length} />
    </Collection>
  )
}
