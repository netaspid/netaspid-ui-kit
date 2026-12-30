import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Online learning. Supply a profile with three objects and three stages. */
export type CourseProjectionProps = CompositionProps

const definition = {
  name: 'CourseProjection',
  group: 'app-course',
  title: 'Period forecast | Online learning',
  preset: ['forecast'],
} as const

export function CourseProjectionView(props: CourseProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
