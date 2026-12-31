import { Button } from '../base/actions/Button'
import { Options, Subject } from './Selection'
import type { DomainPatternProps, TransferProps } from './types'
import { useSelection } from './useSelection'

export function Booking(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Booking">
      {() => (
        <>
          <Options items={m.profile.slots ?? []} value={m.detail} label={m.t('Time')} onChange={m.change} />
          {m.detail && (
            <Button onClick={() => m.change('')}>
              {m.t('Cancel')} {m.detail}
            </Button>
          )}
        </>
      )}
    </Subject>
  )
}

export function StageMap(props: DomainPatternProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Transition matrix">
      {(r) => (
        <div className="ns-scroll">
          <table>
            <thead>
              <tr>
                <th>{m.profile.name}</th>
                {m.profile.stages.map((stage) => (
                  <th key={stage}>{stage}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {m.records.map((row) => (
                <tr key={row.id}>
                  <th>{row.name}</th>
                  {m.profile.stages.map((stage) => (
                    <td key={stage}>
                      <Button
                        variant="secondary"
                        aria-pressed={(r === row ? m.detail || row.stage : row.stage) === stage}
                        onClick={() => m.select(row, stage)}
                      >
                        {stage}
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Subject>
  )
}

export function Transfer(props: TransferProps) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Transfer">
      {(r) => (
        <>
          <span>
            {r.owner} → {m.detail}
          </span>
          <Options label={m.t('Owner')} items={m.profile.owners ?? []} value={m.detail} onChange={m.change} />
          <Button
            disabled={!m.detail || !props.onTransfer}
            onClick={() => props.onTransfer?.(r.id, m.detail)}
          >
            {m.profile.verb}
          </Button>
        </>
      )}
    </Subject>
  )
}
