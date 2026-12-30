import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Online learning. Supply a profile with three objects and three stages. */
export type CourseRelationProps = CompositionProps

const definition = {
  name: 'CourseRelation',
  group: 'app-course',
  title: 'Related item | Online learning',
  preset: ['relation'],
} as const

export function CourseRelationView(props: CourseRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
