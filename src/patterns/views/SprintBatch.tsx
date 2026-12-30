import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Team resources. Supply a profile with three objects and three stages. */
export type SprintBatchProps = CompositionProps

const definition = {
  name: 'SprintBatch',
  group: 'app-sprint',
  title: 'Batch operation | Team resources',
  preset: ['bulk'],
} as const

export function SprintBatchView(props: SprintBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
