import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Procurement. Supply a profile with three objects and three stages. */
export type SupplyMetricProps = CompositionProps

const definition = {
  name: 'SupplyMetric',
  group: 'app-supply',
  title: 'Period indicator | Procurement',
  preset: ['metric'],
} as const

export function SupplyMetricView(props: SupplyMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
