import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Recurrence / Online learning. Supply a profile with three objects and three stages. */
export type CourseWeekdayPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourseWeekdayPicker',
  group: 'app-course',
  title: 'Recurrence | Online learning',
  preset: ['special2'],
} as const

export function CourseWeekdayPickerView(props: CourseWeekdayPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
