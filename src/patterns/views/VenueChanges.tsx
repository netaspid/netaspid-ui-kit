import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueChangesProps = CompositionProps

const definition = {
  name: 'VenueChanges',
  group: 'app-venue',
  title: 'Change preview | Tickets and events',
  preset: ['audit'],
} as const

export function VenueChangesView(props: VenueChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
