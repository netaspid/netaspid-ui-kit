import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Library. Supply a profile with three objects and three stages. */
export type LibraryStageFacetProps = CompositionProps

const definition = {
  name: 'LibraryStageFacet',
  group: 'app-library',
  title: 'Stage filter | Library',
  preset: ['facet'],
} as const

export function LibraryStageFacetView(props: LibraryStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
