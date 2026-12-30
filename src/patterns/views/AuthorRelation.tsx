import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Publisher. Supply a profile with three objects and three stages. */
export type AuthorRelationProps = CompositionProps

const definition = {
  name: 'AuthorRelation',
  group: 'app-author',
  title: 'Related item | Publisher',
  preset: ['relation'],
} as const

export function AuthorRelationView(props: AuthorRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
