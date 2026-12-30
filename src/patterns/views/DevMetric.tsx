import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Development of software. Supply a profile with three objects and three stages. */
export type DevMetricProps = CompositionProps

const definition = {
  name: 'DevMetric',
  group: 'app-dev',
  title: 'Period indicator | Development of software',
  preset: ['metric'],
} as const

export function DevMetricView(props: DevMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
