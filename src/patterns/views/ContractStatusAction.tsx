import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Contracts. Supply a profile with three objects and three stages. */
export type ContractStatusActionProps = CompositionProps

const definition = {
  name: 'ContractStatusAction',
  group: 'app-contract',
  title: 'Status action | Contracts',
  preset: ['action'],
} as const

export function ContractStatusActionView(props: ContractStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
