import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueSignalProps = CompositionProps

const definition = {
  name: 'VenueSignal',
  group: 'app-venue',
  title: 'Analytics dashboard | Tickets and events',
  preset: ['trend'],
} as const

export function VenueSignalView(props: VenueSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
