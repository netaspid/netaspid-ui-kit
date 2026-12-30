import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Online learning. Supply a profile with three objects and three stages. */
export type CourseShareProps = CompositionProps

const definition = {
  name: 'CourseShare',
  group: 'app-course',
  title: 'Metric breakdown | Online learning',
  preset: ['split'],
} as const

export function CourseShareView(props: CourseShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
