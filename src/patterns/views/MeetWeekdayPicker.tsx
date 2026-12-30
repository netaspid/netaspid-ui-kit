import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Negotiating. Supply a profile with three objects and three stages. */
export type MeetWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'MeetWeekdayPicker',
  group: 'app-meet',
  title: 'Recurrence | Negotiating',
  preset: ['special2'],
} as const

export function MeetWeekdayPickerView(props: MeetWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
