import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueThresholdProps = CompositionProps

const definition = {
  name: 'VenueThreshold',
  group: 'app-venue',
  title: 'Threshold check | Tickets and events',
  preset: ['limit'],
} as const

export function VenueThresholdView(props: VenueThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
