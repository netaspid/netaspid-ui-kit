import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillMetricProps = CompositionProps

const definition = {
  name: 'FulfillMetric',
  group: 'app-fulfill',
  title: 'Period indicator | Warehouse and equipment',
  preset: ['metric'],
} as const

export function FulfillMetricView(props: FulfillMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
