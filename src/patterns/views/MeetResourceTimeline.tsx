import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Negotiating. Supply a profile with three objects and three stages. */
export type MeetResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'MeetResourceTimeline',
  group: 'app-meet',
  title: 'Timeline | Negotiating',
  preset: ['special3'],
} as const

export function MeetResourceTimelineView(props: MeetResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
