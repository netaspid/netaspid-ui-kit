import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Procurement. Supply a profile with three objects and three stages. */
export type SupplyBatchProps = CompositionProps

const definition = {
  name: 'SupplyBatch',
  group: 'app-supply',
  title: 'Batch operation | Procurement',
  preset: ['bulk'],
} as const

export function SupplyBatchView(props: SupplyBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
