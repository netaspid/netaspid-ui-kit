import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Contracts. Supply a profile with three objects and three stages. */
export type ContractOwnerProps = CompositionProps

const definition = {
  name: 'ContractOwner',
  group: 'app-contract',
  title: 'Assignee selection | Contracts',
  preset: ['assign'],
} as const

export function ContractOwnerView(props: ContractOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
