import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Restaurant. Supply a profile with three objects and three stages. */
export type TableBatchProps = CompositionProps

const definition = {
  name: 'TableBatch',
  group: 'app-table',
  title: 'Batch operation | Restaurant',
  preset: ['bulk'],
} as const

export function TableBatchView(props: TableBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
