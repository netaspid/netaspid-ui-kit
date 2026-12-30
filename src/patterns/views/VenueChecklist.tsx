import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueChecklistProps = CompositionProps

const definition = {
  name: 'VenueChecklist',
  group: 'app-venue',
  title: 'Completeness check | Tickets and events',
  preset: ['quality'],
} as const

export function VenueChecklistView(props: VenueChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
