import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Library. Supply a profile with three objects and three stages. */
export type LibraryRankProps = CompositionProps

const definition = {
  name: 'LibraryRank',
  group: 'app-library',
  title: 'Ranking | Library',
  preset: ['rank'],
} as const

export function LibraryRankView(props: LibraryRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
