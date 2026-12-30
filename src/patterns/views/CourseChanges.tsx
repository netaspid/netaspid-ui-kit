import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Online learning. Supply a profile with three objects and three stages. */
export type CourseChangesProps = CompositionProps

const definition = {
  name: 'CourseChanges',
  group: 'app-course',
  title: 'Change preview | Online learning',
  preset: ['audit'],
} as const

export function CourseChangesView(props: CourseChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
