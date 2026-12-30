import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Photo studios. Supply a profile with three objects and three stages. */
export type StudioResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'StudioResourceTimeline',
  group: 'app-studio',
  title: 'Timeline | Photo studios',
  preset: ['special3'],
} as const

export function StudioResourceTimelineView(props: StudioResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
