import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Online learning. Supply a profile with three objects and three stages. */
export type CourseStatusActionProps = CompositionProps

const definition = {
  name: 'CourseStatusAction',
  group: 'app-course',
  title: 'Status action | Online learning',
  preset: ['action'],
} as const

export function CourseStatusActionView(props: CourseStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
