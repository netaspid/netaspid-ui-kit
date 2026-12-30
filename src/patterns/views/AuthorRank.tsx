import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Publisher. Supply a profile with three objects and three stages. */
export type AuthorRankProps = CompositionProps

const definition = {
  name: 'AuthorRank',
  group: 'app-author',
  title: 'Ranking | Publisher',
  preset: ['rank'],
} as const

export function AuthorRankView(props: AuthorRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
