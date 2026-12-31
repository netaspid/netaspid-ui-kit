import { Progress } from '../base/display/Progress'
import { Tiles } from '../controls/Choices'
import { Interval, Measure, Range } from '../controls/Numbers'
import type { Bounds } from '../controls/types'
import { totalAmount } from './model'
import { Subject } from './Selection'
import type { Nested, NestedNumberProps, RangeSliderProps } from './types'
import { useSelection } from './useSelection'

export function QuantityStepper(props: NestedNumberProps) {
  const m = useSelection(props, 0)
  return (
    <Subject model={m} title="Quantity" navigate={props.onNavigate}>
      {() => <Measure label={m.profile.measure} unit={m.profile.unit} value={m.detail} onChange={m.change} />}
    </Subject>
  )
}

export function PercentInput(props: NestedNumberProps) {
  const m = useSelection(props, 0)
  return (
    <Subject model={m} title="Share" navigate={props.onNavigate}>
      {() => <Range label={m.profile.measure} value={m.detail} onChange={m.change} />}
    </Subject>
  )
}

export function RangeSlider(props: RangeSliderProps) {
  const m = useSelection<Bounds>(props, [0, 100])
  return (
    <Subject model={m} title="Bounds" navigate={props.onNavigate}>
      {() => (
        <Interval label={m.profile.measure} unit={m.profile.unit} value={m.detail} onChange={m.change} />
      )}
    </Subject>
  )
}

export function CapacitySegments(props: Nested) {
  const m = useSelection(props, '')
  const sum = totalAmount(m.records)
  return (
    <Subject model={m} title="Capacity" navigate={props.onNavigate}>
      {() => m.records.map((r) => <Progress key={r.id} label={r.name} value={r.amount ?? 0} max={sum} />)}
    </Subject>
  )
}

export function Limit(props: NestedNumberProps) {
  const m = useSelection(props, props.profile.base ?? 0)
  return (
    <Subject model={m} title="Limit" navigate={props.onNavigate}>
      {(r) => (
        <>
          <Range
            label={m.profile.measure}
            max={Math.max(100, r.amount ?? 0, m.profile.base ?? 0)}
            unit={m.profile.unit}
            value={m.detail}
            onChange={m.change}
          />
          <output>{m.t((r.amount ?? 0) > m.detail ? 'Above limit' : 'Within limit')}</output>
        </>
      )}
    </Subject>
  )
}

export function ChoiceCards(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Action" navigate={props.onNavigate}>
      {() => (
        <Tiles label={m.t('Action')} options={props.options ?? []} value={m.detail} onChange={m.change} />
      )}
    </Subject>
  )
}
