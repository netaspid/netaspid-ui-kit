import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Contracts. Supply a profile with three objects and three stages. */
export type ContractRuleProps = CompositionProps

const definition = {
  name: 'ContractRule',
  group: 'app-contract',
  title: 'Selection rule | Contracts',
  preset: ['filter'],
} as const

export function ContractRuleView(props: ContractRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
