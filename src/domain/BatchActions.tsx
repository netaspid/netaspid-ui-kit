import { Button } from '../base/actions/Button'
import { Progress } from '../base/display/Progress'
import { Checkbox } from '../base/fields/Checkbox'
import { toggleValue } from '../hooks/useMultiValue'
import { totalAmount } from './model'
import { Subject } from './Selection'
import type { BatchProps, ChoicesProps, SelectionPatternProps } from './types'
import { useSelection } from './useSelection'

function Choices({ model: m }: ChoicesProps) {
  return m.records.map((r) => (
    <Checkbox
      key={r.id}
      label={r.name}
      checked={m.detail.includes(r.id)}
      onChange={() => m.change(toggleValue(m.detail, r.id))}
    />
  ))
}

export function Batch(props: BatchProps) {
  const m = useSelection<readonly string[]>(props, [])
  return (
    <Subject model={m} title="Batch" keepDetail>
      {() => (
        <>
          <Choices model={m} />
          <Button disabled={!m.detail.length || !props.onApply} onClick={() => props.onApply?.(m.detail)}>
            {m.profile.verb} ({m.detail.length})
          </Button>
        </>
      )}
    </Subject>
  )
}

export function SelectionTotal(props: SelectionPatternProps) {
  const m = useSelection<readonly string[]>(props, [])
  return (
    <Subject model={m} title="Selection total" keepDetail>
      {() => (
        <>
          <Choices model={m} />
          <output>{m.format(totalAmount(m.records, m.detail))}</output>
        </>
      )}
    </Subject>
  )
}

export function Checklist(props: SelectionPatternProps) {
  const m = useSelection<readonly string[]>(props, [])
  return (
    <Subject model={m} title="Checklist" keepDetail>
      {() => (
        <>
          <Progress
            label={m.t('Verified')}
            value={m.records.filter((row) => m.detail.includes(row.id)).length}
            max={m.records.length}
          />
          <Choices model={m} />
        </>
      )}
    </Subject>
  )
}
