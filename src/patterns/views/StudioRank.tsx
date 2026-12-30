import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Photo studios. Supply a profile with three objects and three stages. */
export type StudioRankProps = CompositionProps

const definition = {
  name: 'StudioRank',
  group: 'app-studio',
  title: 'Ranking | Photo studios',
  preset: ['rank'],
} as const

export function StudioRankView(props: StudioRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
