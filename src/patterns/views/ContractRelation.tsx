import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Contracts. Supply a profile with three objects and three stages. */
export type ContractRelationProps = CompositionProps

const definition = {
  name: 'ContractRelation',
  group: 'app-contract',
  title: 'Related item | Contracts',
  preset: ['relation'],
} as const

export function ContractRelationView(props: ContractRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
