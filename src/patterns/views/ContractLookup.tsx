import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Contracts. Supply a profile with three objects and three stages. */
export type ContractLookupProps = CompositionProps

const definition = {
  name: 'ContractLookup',
  group: 'app-contract',
  title: 'Item lookup | Contracts',
  preset: ['finder'],
} as const

export function ContractLookupView(props: ContractLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
