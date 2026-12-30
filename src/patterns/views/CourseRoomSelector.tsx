import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Premises / Online learning. Supply a profile with three objects and three stages. */
export type CourseRoomSelectorProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourseRoomSelector',
  group: 'app-course',
  title: 'Premises | Online learning',
  preset: ['special4'],
} as const

export function CourseRoomSelectorView(props: CourseRoomSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
