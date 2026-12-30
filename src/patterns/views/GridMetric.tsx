import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / The power grid. Supply a profile with three objects and three stages. */
export type GridMetricProps = CompositionProps

const definition = {
  name: 'GridMetric',
  group: 'app-grid',
  title: 'Period indicator | The power grid',
  preset: ['metric'],
} as const

export function GridMetricView(props: GridMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
