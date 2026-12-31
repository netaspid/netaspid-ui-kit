import { Button } from '../base/actions/Button'
import { Checkbox } from '../base/fields/Checkbox'
import { NumberInput } from '../base/fields/NumberInput'
import { Subject } from './Selection'
import type { NumberPatternProps, RuleProps, ValueFieldProps } from './types'
import { useRule, useSelection } from './useSelection'

export function Metric(props: NumberPatternProps) {
  const m = useSelection(props, 0)
  return (
    <Subject model={m} title="Metric">
      {(r) => (
        <>
          <output>
            {m.profile.measure} · {m.format(r.measurements?.[m.detail] ?? r.amount)}
          </output>
          <div className="ns-row">
            {r.measurements?.map((v, i) => (
              <Button key={i} aria-pressed={i === m.detail} onClick={() => m.change(i)}>
                {i + 1} · {m.format(v)}
              </Button>
            ))}
          </div>
        </>
      )}
    </Subject>
  )
}

export function ValueField(props: ValueFieldProps) {
  const m = useSelection(props, null)
  return (
    <Subject model={m} title="Edit value">
      {(r) => {
        const base = r.amount ?? m.profile.base ?? 0
        return (
          <>
            <NumberInput
              min={-Number.MAX_SAFE_INTEGER}
              label={m.profile.measure}
              value={m.detail ?? base}
              onChange={m.change}
            />
            <output>
              {m.t('Difference')} {m.format((m.detail ?? base) - base)}
            </output>
          </>
        )
      }}
    </Subject>
  )
}

export function Threshold(props: NumberPatternProps) {
  const m = useSelection(props, props.profile.base ?? 0)
  return (
    <Subject model={m} title="Threshold" keepDetail>
      {() => (
        <>
          <NumberInput
            label={m.profile.measure}
            min={-Number.MAX_SAFE_INTEGER}
            value={m.detail}
            onChange={m.change}
          />
          {m.records.map((r) => (
            <div key={r.id}>
              {r.name} · {m.format(r.amount)}{' '}
              {r.amount !== undefined && r.amount > m.detail && m.t('Above limit')}
            </div>
          ))}
        </>
      )}
    </Subject>
  )
}

export function Rule(props: RuleProps) {
  const { m, matching, toggle, setLimit } = useRule(props)
  return (
    <Subject model={m} title="Filter" keepDetail>
      {() => (
        <>
          <Checkbox label={m.t('At most')} checked={m.detail.maximum} onChange={toggle} />
          <NumberInput label={m.profile.measure} value={m.detail.limit} onChange={setLimit} />
          {matching.map((r) => (
            <div key={r.id}>
              {r.name} · {m.format(r.amount)}
            </div>
          ))}
        </>
      )}
    </Subject>
  )
}

export function Signal(props: NumberPatternProps) {
  const m = useSelection(props, 0)
  return (
    <Subject model={m} title="Measurements">
      {(r) => (
        <>
          <div className="ns-row">
            {r.measurements?.map((v, i) => (
              <Button key={i} aria-pressed={m.detail === i} onClick={() => m.change(i)}>
                {m.format(v)}
              </Button>
            ))}
          </div>
          <output>
            {m.profile.measure} · {m.format(r.measurements?.[m.detail])}
          </output>
        </>
      )}
    </Subject>
  )
}

export function Projection(props: NumberPatternProps) {
  const m = useSelection(props, 1)
  return (
    <Subject model={m} title="Projection">
      {(r) => (
        <>
          <NumberInput
            label={m.t('Period')}
            min={1}
            max={r.forecast?.length || 1}
            value={m.detail}
            onChange={m.change}
          />
          <output>{m.format(r.forecast?.[m.detail - 1])}</output>
        </>
      )}
    </Subject>
  )
}
