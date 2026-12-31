import { Collection, Editor, PickRow, Table } from './Grid'
import { byDate, group, total } from './model'
import type { RecordsProps } from './types'
import { useRecords } from './useRecords'

export function GridTotals(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Totals">
      <Table model={m} />
      <output>
        {m.t('Total')} {total(m, m.filtered)}
      </output>
    </Collection>
  )
}

export function RecordBoard(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Board">
      <div className="ns-grid">
        {group(m.page, 'stage').map(([key, rows]) => (
          <div className="ns-panel" key={key}>
            <h3>{m.display(rows[0], 'stage')}</h3>
            {rows.map((r) => (
              <div key={r.id}>
                <PickRow model={m} row={r} />
                <Editor model={m} row={r} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Collection>
  )
}

export function ResourceMatrix(props: RecordsProps) {
  const m = useRecords(props)
  const stages = group(m.page, 'stage')
  return (
    <Collection model={m} title="Resources">
      <div className="ns-scroll">
        <table>
          <thead>
            <tr>
              <th>{m.t('Owner')}</th>
              {stages.map(([key, rows]) => (
                <th key={key}>{m.display(rows[0], 'stage')}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group(m.page, 'owner').map(([owner, rows]) => (
              <tr key={owner}>
                <th>{m.display(rows[0], 'owner')}</th>
                {stages.map(([key]) => {
                  const cells = rows.filter((r) => r.stage === key)
                  return (
                    <td key={key}>
                      {total(m, cells)}
                      {cells.map((r) => (
                        <PickRow model={m} row={r} key={r.id} />
                      ))}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Collection>
  )
}

export function DataCalendar(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Calendar">
      <div className="ns-grid">
        {byDate(m.page).map(([day, rows]) => (
          <section key={day} className="ns-panel">
            <h3>{day}</h3>
            {rows.map((r) => (
              <PickRow key={r.id} row={r} model={m} />
            ))}
          </section>
        ))}
      </div>
    </Collection>
  )
}

export function DrillDown(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Stage totals">
      {group(m.page, 'stage').map(([key, rows]) => (
        <details open key={key}>
          <summary>
            {m.display(rows[0], 'stage')} · {total(m, rows)}
          </summary>
          {rows.map((r) => (
            <div key={r.id} className="ns-row">
              <PickRow model={m} row={r} />
              {m.display(r, 'amount')}
            </div>
          ))}
        </details>
      ))}
    </Collection>
  )
}
