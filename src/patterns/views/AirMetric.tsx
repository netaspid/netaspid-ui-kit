import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Air quality. Supply a profile with three objects and three stages. */
export type AirMetricProps = CompositionProps

const definition = {
  name: 'AirMetric',
  group: 'app-air',
  title: 'Period indicator | Air quality',
  preset: ['metric'],
} as const

export function AirMetricView(props: AirMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
