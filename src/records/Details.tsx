import { Collection, Editor, PickRow, Table } from './Grid'
import type { RecordsProps, RowProps } from './types'
import { useRecords } from './useRecords'

function Properties({ model: m, row }: RowProps) {
  return (
    <article className="ns-panel">
      <h3>{row.name}</h3>
      {m.state.columns.map((key) => (
        <div key={key}>
          {m.t(key)} · {m.display(row, key)}
        </div>
      ))}
      <Editor model={m} row={row} />
    </article>
  )
}

export function Details(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Details">
      <div className="ns-row">
        {m.page.map((r) => (
          <PickRow key={r.id} model={m} row={r} />
        ))}
      </div>
      {m.active && <Properties key={m.active.id} model={m} row={m.active} />}
    </Collection>
  )
}

export function RowExpansion(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Expandable rows">
      {m.page.map((r) => (
        <div className="ns-row" key={r.id}>
          <PickRow model={m} row={r} />
          <details>
            <summary>{m.t('Details')}</summary>
            <Properties model={m} row={r} />
          </details>
        </div>
      ))}
    </Collection>
  )
}

export function MasterDetail(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Records and details">
      <div className="ns-grid">
        <Table model={m} />
        {m.active && <Properties key={m.active.id} model={m} row={m.active} />}
      </div>
    </Collection>
  )
}

export function RecordGallery(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Gallery">
      <div className="ns-grid">
        {m.page.map((r) => (
          <div key={r.id}>
            <PickRow model={m} row={r} />
            <Properties model={m} row={r} />
          </div>
        ))}
      </div>
    </Collection>
  )
}
