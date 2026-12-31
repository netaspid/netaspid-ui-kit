import { Button } from '../base/actions/Button'
import { Input } from '../base/fields/Input'
import { matches, stageRows } from './model'
import { Options, Subject } from './Selection'
import type { DomainPatternProps, TogglePatternProps } from './types'
import { useIdentity, useSelection } from './useSelection'

export function Lookup(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Find record">
      {(r) => (
        <>
          <Input
            label={m.t('Search')}
            type="search"
            value={m.detail}
            onChange={(e) => m.change(e.target.value)}
          />
          <output>
            {r.name} · {m.format(r.amount)}
          </output>
          {m.detail &&
            matches(m.records, m.detail, m.locale).map((row) => (
              <Button key={row.id} onClick={() => m.select(row)}>
                {row.name}
              </Button>
            ))}
        </>
      )}
    </Subject>
  )
}

export function Identity(props: DomainPatternProps) {
  const { m, position, previous, next } = useIdentity(props)
  return (
    <Subject model={m} title="Item details">
      {(r) => {
        return (
          <>
            <strong>{r.name}</strong>
            <span>
              {r.id} · {r.stage}
            </span>
            <div>
              {m.profile.measure} · {m.format(r.amount)}
            </div>
            <div className="ns-row">
              <Button onClick={previous}>{m.t('Previous')}</Button>
              <span>
                {position} / {m.records.length}
              </span>
              <Button onClick={next}>{m.t('Next')}</Button>
            </div>
          </>
        )
      }}
    </Subject>
  )
}

export function StageFacet(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Stage filter">
      {(r) => (
        <>
          <Options
            label={m.t('Stage')}
            items={m.profile.stages}
            value={m.detail || r.stage || ''}
            onChange={m.change}
          />
          <ul>
            {stageRows(m.records, m.detail || r.stage).map((row) => (
              <li key={row.id}>
                {row.name} · {m.format(row.amount)}
              </li>
            ))}
          </ul>
        </>
      )}
    </Subject>
  )
}

export function StatusAction(props: TogglePatternProps) {
  const m = useSelection(props, false)
  return (
    <Subject model={m} title="Status">
      {(r) => (
        <>
          <output>{r.stage}</output>
          <Button aria-pressed={m.detail} onClick={() => m.change(!m.detail)}>
            {m.detail ? m.t('Undo') : m.profile.verb}
          </Button>
        </>
      )}
    </Subject>
  )
}

export function Owner(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Assign owner">
      {(r) => (
        <Options
          items={m.profile.owners ?? []}
          value={m.detail || r.owner || ''}
          label={m.t('Owner')}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}
