import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Calendar / Online learning. Supply a profile with three objects and three stages. */
export type CourseCalendarGridProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourseCalendarGrid',
  group: 'app-course',
  title: 'Calendar | Online learning',
  preset: ['special1'],
} as const

export function CourseCalendarGridView(props: CourseCalendarGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
