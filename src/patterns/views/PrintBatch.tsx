import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Printing. Supply a profile with three objects and three stages. */
export type PrintBatchProps = CompositionProps

const definition = {
  name: 'PrintBatch',
  group: 'app-print',
  title: 'Batch operation | Printing',
  preset: ['bulk'],
} as const

export function PrintBatchView(props: PrintBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
