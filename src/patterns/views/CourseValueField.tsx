import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Online learning. Supply a profile with three objects and three stages. */
export type CourseValueFieldProps = CompositionProps

const definition = {
  name: 'CourseValueField',
  group: 'app-course',
  title: 'Baseline deviation | Online learning',
  preset: ['unit'],
} as const

export function CourseValueFieldView(props: CourseValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
