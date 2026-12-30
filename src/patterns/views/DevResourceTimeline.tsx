import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Development of software. Supply a profile with three objects and three stages. */
export type DevResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'DevResourceTimeline',
  group: 'app-dev',
  title: 'Deadline | Development of software',
  preset: ['special2'],
} as const

export function DevResourceTimelineView(props: DevResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
