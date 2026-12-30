import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Online learning. Supply a profile with three objects and three stages. */
export type CourseBatchProps = CompositionProps

const definition = {
  name: 'CourseBatch',
  group: 'app-course',
  title: 'Batch operation | Online learning',
  preset: ['bulk'],
} as const

export function CourseBatchView(props: CourseBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
