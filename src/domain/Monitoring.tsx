import { Reorder, Segments, Steps, Tiles } from '../controls/Choices'
import { Measure } from '../controls/Numbers'
import { Subject } from './Selection'
import type { Nested, NestedListProps, NestedNumberProps } from './types'
import { useSelection } from './useSelection'

export function RouteTrace(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Route" navigate={props.onNavigate}>
      {(r) => (
        <Steps
          label={m.t('Route')}
          options={props.options ?? m.profile.stages}
          value={m.detail || r.stage}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function OrderQueue(props: NestedListProps) {
  const m = useSelection<readonly string[]>(props, [])
  return (
    <Subject model={m} title="Queue" navigate={props.onNavigate}>
      {() => (
        <Reorder
          label={m.t('Order')}
          options={props.options ?? m.profile.stages}
          value={m.detail}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}

export function AnomalyMap(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Event map" navigate={props.onNavigate}>
      {(r) => (
        <>
          <Tiles
            label={m.t('Events')}
            options={props.options ?? r.events?.map((e) => e.label) ?? m.profile.stages}
            value={m.detail}
            onChange={m.change}
          />
          <output>
            {r.name}
            {m.detail && ' · ' + m.detail}
          </output>
        </>
      )}
    </Subject>
  )
}

export function LatencyProbe(props: NestedNumberProps) {
  const m = useSelection(props, 0)
  return (
    <Subject model={m} title="Measurement" navigate={props.onNavigate}>
      {(r) => (
        <>
          <output>{m.format(r.measurements?.[m.detail] ?? r.amount)}</output>
          <Measure
            label={m.t('Sample')}
            max={Math.max(0, (r.measurements?.length ?? 1) - 1)}
            value={m.detail}
            onChange={m.change}
          />
        </>
      )}
    </Subject>
  )
}

export function Topology(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Links" navigate={props.onNavigate}>
      {(r) => (
        <>
          <strong>
            {r.name} → {m.detail}
          </strong>
          <Segments
            label={m.t('Links')}
            options={props.options ?? m.records.filter((item) => item !== r).map((item) => item.name)}
            value={m.detail}
            onChange={m.change}
          />
        </>
      )}
    </Subject>
  )
}

export function RouteStops(props: Nested) {
  const m = useSelection(props, '')
  return (
    <Subject model={m} title="Stops" navigate={props.onNavigate}>
      {(r) => (
        <Segments
          label={m.t('Stop')}
          options={props.options ?? m.profile.stages}
          value={m.detail || r.stage}
          onChange={m.change}
        />
      )}
    </Subject>
  )
}
