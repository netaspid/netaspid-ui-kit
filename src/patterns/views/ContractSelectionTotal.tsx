import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Contracts. Supply a profile with three objects and three stages. */
export type ContractSelectionTotalProps = CompositionProps

const definition = {
  name: 'ContractSelectionTotal',
  group: 'app-contract',
  title: 'Selection total | Contracts',
  preset: ['sum'],
} as const

export function ContractSelectionTotalView(props: ContractSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
