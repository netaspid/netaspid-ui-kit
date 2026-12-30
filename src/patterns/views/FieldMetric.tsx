import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / On-site service. Supply a profile with three objects and three stages. */
export type FieldMetricProps = CompositionProps

const definition = {
  name: 'FieldMetric',
  group: 'app-field',
  title: 'Period indicator | On-site service',
  preset: ['metric'],
} as const

export function FieldMetricView(props: FieldMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
