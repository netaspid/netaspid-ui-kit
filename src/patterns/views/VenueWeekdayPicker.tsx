import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'VenueWeekdayPicker',
  group: 'app-venue',
  title: 'Recurrence | Tickets and events',
  preset: ['special2'],
} as const

export function VenueWeekdayPickerView(props: VenueWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
