import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueMetricProps = CompositionProps

const definition = {
  name: 'VenueMetric',
  group: 'app-venue',
  title: 'Period indicator | Tickets and events',
  preset: ['metric'],
} as const

export function VenueMetricView(props: VenueMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
