import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Photo studios. Supply a profile with three objects and three stages. */
export type StudioMetricProps = CompositionProps

const definition = {
  name: 'StudioMetric',
  group: 'app-studio',
  title: 'Period indicator | Photo studios',
  preset: ['metric'],
} as const

export function StudioMetricView(props: StudioMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
