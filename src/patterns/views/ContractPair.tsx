import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Contracts. Supply a profile with three objects and three stages. */
export type ContractPairProps = CompositionProps

const definition = {
  name: 'ContractPair',
  group: 'app-contract',
  title: 'Record comparison | Contracts',
  preset: ['compare'],
} as const

export function ContractPairView(props: ContractPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
