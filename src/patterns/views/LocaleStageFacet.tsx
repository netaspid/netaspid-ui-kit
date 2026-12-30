import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Translations. Supply a profile with three objects and three stages. */
export type LocaleStageFacetProps = CompositionProps

const definition = {
  name: 'LocaleStageFacet',
  group: 'app-locale',
  title: 'Stage filter | Translations',
  preset: ['facet'],
} as const

export function LocaleStageFacetView(props: LocaleStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
