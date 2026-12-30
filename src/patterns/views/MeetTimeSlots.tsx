import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Negotiating. Supply a profile with three objects and three stages. */
export type MeetTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'MeetTimeSlots',
  group: 'app-meet',
  title: 'Slots | Negotiating',
  preset: ['special0'],
} as const

export function MeetTimeSlotsView(props: MeetTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
