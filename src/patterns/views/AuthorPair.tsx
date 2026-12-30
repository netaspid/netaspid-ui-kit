import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Publisher. Supply a profile with three objects and three stages. */
export type AuthorPairProps = CompositionProps

const definition = {
  name: 'AuthorPair',
  group: 'app-author',
  title: 'Record comparison | Publisher',
  preset: ['compare'],
} as const

export function AuthorPairView(props: AuthorPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
