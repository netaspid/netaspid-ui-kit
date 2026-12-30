import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Online learning. Supply a profile with three objects and three stages. */
export type CourseIdentityProps = CompositionProps

const definition = {
  name: 'CourseIdentity',
  group: 'app-course',
  title: 'Item details | Online learning',
  preset: ['identity'],
} as const

export function CourseIdentityView(props: CourseIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
