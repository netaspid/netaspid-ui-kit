import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Fleet management. Supply a profile with three objects and three stages. */
export type FleetMetricProps = CompositionProps

const definition = {
  name: 'FleetMetric',
  group: 'app-fleet',
  title: 'Period indicator | Fleet management',
  preset: ['metric'],
} as const

export function FleetMetricView(props: FleetMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
