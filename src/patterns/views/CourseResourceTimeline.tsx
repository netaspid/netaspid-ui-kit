import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Timeline / Online learning. Supply a profile with three objects and three stages. */
export type CourseResourceTimelineProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourseResourceTimeline',
  group: 'app-course',
  title: 'Timeline | Online learning',
  preset: ['special3'],
} as const

export function CourseResourceTimelineView(props: CourseResourceTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
