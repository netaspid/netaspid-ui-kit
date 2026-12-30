import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / The railway. Supply a profile with three objects and three stages. */
export type RailMetricProps = CompositionProps

const definition = {
  name: 'RailMetric',
  group: 'app-rail',
  title: 'Period indicator | The railway',
  preset: ['metric'],
} as const

export function RailMetricView(props: RailMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
