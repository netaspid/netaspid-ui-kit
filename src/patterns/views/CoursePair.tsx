import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Online learning. Supply a profile with three objects and three stages. */
export type CoursePairProps = CompositionProps

const definition = {
  name: 'CoursePair',
  group: 'app-course',
  title: 'Record comparison | Online learning',
  preset: ['compare'],
} as const

export function CoursePairView(props: CoursePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
