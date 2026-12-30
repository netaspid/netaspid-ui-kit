import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Publisher. Supply a profile with three objects and three stages. */
export type AuthorStageFacetProps = CompositionProps

const definition = {
  name: 'AuthorStageFacet',
  group: 'app-author',
  title: 'Stage filter | Publisher',
  preset: ['facet'],
} as const

export function AuthorStageFacetView(props: AuthorStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
