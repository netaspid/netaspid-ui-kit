import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Contracts. Supply a profile with three objects and three stages. */
export type ContractRankProps = CompositionProps

const definition = {
  name: 'ContractRank',
  group: 'app-contract',
  title: 'Ranking | Contracts',
  preset: ['rank'],
} as const

export function ContractRankView(props: ContractRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
