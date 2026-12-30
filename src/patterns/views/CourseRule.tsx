import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Online learning. Supply a profile with three objects and three stages. */
export type CourseRuleProps = CompositionProps

const definition = {
  name: 'CourseRule',
  group: 'app-course',
  title: 'Selection rule | Online learning',
  preset: ['filter'],
} as const

export function CourseRuleView(props: CourseRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
