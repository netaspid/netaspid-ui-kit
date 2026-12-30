import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / On-site service. Supply a profile with three objects and three stages. */
export type FieldBatchProps = CompositionProps

const definition = {
  name: 'FieldBatch',
  group: 'app-field',
  title: 'Batch operation | On-site service',
  preset: ['bulk'],
} as const

export function FieldBatchView(props: FieldBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
