import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Banking. Supply a profile with three objects and three stages. */
export type AccountStageFacetProps = CompositionProps

const definition = {
  name: 'AccountStageFacet',
  group: 'app-account',
  title: 'Stage filter | Banking',
  preset: ['facet'],
} as const

export function AccountStageFacetView(props: AccountStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
