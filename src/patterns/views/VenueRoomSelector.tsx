import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'VenueRoomSelector',
  group: 'app-venue',
  title: 'Premises | Tickets and events',
  preset: ['special4'],
} as const

export function VenueRoomSelectorView(props: VenueRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
