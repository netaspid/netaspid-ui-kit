import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Contracts. Supply a profile with three objects and three stages. */
export type ContractBatchProps = CompositionProps

const definition = {
  name: 'ContractBatch',
  group: 'app-contract',
  title: 'Batch operation | Contracts',
  preset: ['bulk'],
} as const

export function ContractBatchView(props: ContractBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
