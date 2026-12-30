import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Online learning. Supply a profile with three objects and three stages. */
export type CourseSignalProps = CompositionProps

const definition = {
  name: 'CourseSignal',
  group: 'app-course',
  title: 'Analytics dashboard | Online learning',
  preset: ['trend'],
} as const

export function CourseSignalView(props: CourseSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
