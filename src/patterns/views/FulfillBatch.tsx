import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillBatchProps = CompositionProps

const definition = {
  name: 'FulfillBatch',
  group: 'app-fulfill',
  title: 'Batch operation | Warehouse and equipment',
  preset: ['bulk'],
} as const

export function FulfillBatchView(props: FulfillBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
