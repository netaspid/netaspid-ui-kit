import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Online learning. Supply a profile with three objects and three stages. */
export type CourseSelectionTotalProps = CompositionProps

const definition = {
  name: 'CourseSelectionTotal',
  group: 'app-course',
  title: 'Selection total | Online learning',
  preset: ['sum'],
} as const

export function CourseSelectionTotalView(props: CourseSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
