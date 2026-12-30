import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Online learning. Supply a profile with three objects and three stages. */
export type CourseOwnerProps = CompositionProps

const definition = {
  name: 'CourseOwner',
  group: 'app-course',
  title: 'Assignee selection | Online learning',
  preset: ['assign'],
} as const

export function CourseOwnerView(props: CourseOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
