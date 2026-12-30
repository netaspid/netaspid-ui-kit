import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / The power grid. Supply a profile with three objects and three stages. */
export type GridBatchProps = CompositionProps

const definition = {
  name: 'GridBatch',
  group: 'app-grid',
  title: 'Batch operation | The power grid',
  preset: ['bulk'],
} as const

export function GridBatchView(props: GridBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
