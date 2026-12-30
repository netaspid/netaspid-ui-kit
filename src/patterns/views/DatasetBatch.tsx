import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Data markup. Supply a profile with three objects and three stages. */
export type DatasetBatchProps = CompositionProps

const definition = {
  name: 'DatasetBatch',
  group: 'app-dataset',
  title: 'Batch operation | Data markup',
  preset: ['bulk'],
} as const

export function DatasetBatchView(props: DatasetBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
