import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Contracts. Supply a profile with three objects and three stages. */
export type ContractIdentityProps = CompositionProps

const definition = {
  name: 'ContractIdentity',
  group: 'app-contract',
  title: 'Item details | Contracts',
  preset: ['identity'],
} as const

export function ContractIdentityView(props: ContractIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
