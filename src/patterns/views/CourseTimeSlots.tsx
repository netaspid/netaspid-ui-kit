import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Slots / Online learning. Supply a profile with three objects and three stages. */
export type CourseTimeSlotsProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourseTimeSlots',
  group: 'app-course',
  title: 'Slots | Online learning',
  preset: ['special0'],
} as const

export function CourseTimeSlotsView(props: CourseTimeSlotsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
