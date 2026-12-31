import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { Subject } from './Selection'
import { compare, rank, report, totalAmount } from './model'
import type { DomainPatternProps, ReportMode, ReportProps, TogglePatternProps } from './types'
import { useSelection } from './useSelection'

export function Rank(props: TogglePatternProps) {
  const m = useSelection(props, false)
  return (
    <Subject model={m} title="Rank" keepDetail>
      {() => (
        <>
          <Button onClick={() => m.change(!m.detail)}>{m.t(m.detail ? 'Descending' : 'Ascending')}</Button>
          <ol>
            {rank(m.records, m.detail).map((r) => (
              <li key={r.id}>
                {r.name} · {m.format(r.amount)}
              </li>
            ))}
          </ol>
        </>
      )}
    </Subject>
  )
}

export function Share(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Share">
      {(r) => <Progress label={r.name} value={r.amount ?? 0} max={totalAmount(m.records)} />}
    </Subject>
  )
}

export function Pair(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Compare">
      {(r) => {
        const { choices, other, difference } = compare(m.records, r, m.detail)
        return (
          <>
            {choices.map((row) => (
              <Button key={row.id} aria-pressed={row === other} onClick={() => m.change(row.id)}>
                {m.t('Compare')} {row.name}
              </Button>
            ))}
            <output>
              {m.t('Difference')} {m.format(difference)}
            </output>
          </>
        )
      }}
    </Subject>
  )
}

export function Relation(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Related item">
      {(r) => {
        const related = m.records.find((row) => row.id === r.relatedId)
        return related ? (
          <Button onClick={() => m.select(related)}>
            {r.name} → {related.name}
          </Button>
        ) : (
          m.t('No records')
        )
      }}
    </Subject>
  )
}

export function Journal(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Journal">
      {(r) => (
        <ol>
          {r.events?.map((event, i) => (
            <li key={i}>
              <time dateTime={event.time}>
                {new Date(event.time).toLocaleString(m.locale, { timeZone: 'UTC' })}
              </time>{' '}
              {event.label}
            </li>
          ))}
        </ol>
      )}
    </Subject>
  )
}

export function Changes(props: TogglePatternProps) {
  const m = useSelection(props, false)
  return (
    <Subject model={m} title="Preview changes">
      {(r) => (
        <>
          <del>{m.format(r.amount)}</del>
          <ins>{m.format(m.detail ? r.amount : r.proposed)}</ins>
          <Button onClick={() => m.change(!m.detail)}>{m.t(m.detail ? 'Undo' : 'Reject')}</Button>
        </>
      )}
    </Subject>
  )
}

export function Report(props: ReportProps) {
  const m = useSelection<ReportMode>(props, 'records')
  return (
    <Subject model={m} title="Report" keepDetail>
      {() => (
        <>
          <div className="ns-row">
            {(['records', 'stages', 'values'] as const).map((key) => (
              <Button key={key} aria-pressed={key === m.detail} onClick={() => m.change(key)}>
                {m.t(key)}
              </Button>
            ))}
          </div>
          {m.records.map((r) => (
            <div key={r.id}>
              {r.name} · {m.detail !== 'values' && r.stage} {m.detail !== 'stages' && m.format(r.amount)}
            </div>
          ))}
          <Button
            disabled={!props.onExport}
            onClick={() => props.onExport?.(report(m.profile.code, m.records, m.detail))}
          >
            {m.t('Save JSON')}
          </Button>
        </>
      )}
    </Subject>
  )
}
