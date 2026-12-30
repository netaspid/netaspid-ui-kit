import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueValueFieldProps = CompositionProps

const definition = {
  name: 'VenueValueField',
  group: 'app-venue',
  title: 'Baseline deviation | Tickets and events',
  preset: ['unit'],
} as const

export function VenueValueFieldView(props: VenueValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
