import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Negotiating. Supply a profile with three objects and three stages. */
export type MeetCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'MeetCalendarGrid',
  group: 'app-meet',
  title: 'Calendar | Negotiating',
  preset: ['special1'],
} as const

export function MeetCalendarGridView(props: MeetCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
