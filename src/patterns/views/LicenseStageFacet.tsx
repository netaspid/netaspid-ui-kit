import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseStageFacetProps = CompositionProps

const definition = {
  name: 'LicenseStageFacet',
  group: 'app-license',
  title: 'Stage filter | Subscriptions and licences',
  preset: ['facet'],
} as const

export function LicenseStageFacetView(props: LicenseStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
