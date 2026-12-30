import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Contracts. Supply a profile with three objects and three stages. */
export type ContractStageFacetProps = CompositionProps

const definition = {
  name: 'ContractStageFacet',
  group: 'app-contract',
  title: 'Stage filter | Contracts',
  preset: ['facet'],
} as const

export function ContractStageFacetView(props: ContractStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
