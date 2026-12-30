import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Online learning. Supply a profile with three objects and three stages. */
export type CourseBookingProps = CompositionProps

const definition = {
  name: 'CourseBooking',
  group: 'app-course',
  title: 'Scheduled action | Online learning',
  preset: ['plan'],
} as const

export function CourseBookingView(props: CourseBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
