import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Deadline / Editorial. Supply a profile with three objects and three stages. */
export type ContentResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContentResourceTimeline',
  group: 'app-content',
  title: 'Deadline | Editorial',
  preset: ['special2'],
} as const

export function ContentResourceTimelineView(props: ContentResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
