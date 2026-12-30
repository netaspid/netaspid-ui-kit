import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Charity. Supply a profile with three objects and three stages. */
export type FundStageFacetProps = CompositionProps

const definition = {
  name: 'FundStageFacet',
  group: 'app-fund',
  title: 'Stage filter | Charity',
  preset: ['facet'],
} as const

export function FundStageFacetView(props: FundStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
