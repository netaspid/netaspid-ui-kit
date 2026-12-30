import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Team resources. Supply a profile with three objects and three stages. */
export type SprintMetricProps = CompositionProps

const definition = {
  name: 'SprintMetric',
  group: 'app-sprint',
  title: 'Period indicator | Team resources',
  preset: ['metric'],
} as const

export function SprintMetricView(props: SprintMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
