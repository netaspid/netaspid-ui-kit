import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Media planning. Supply a profile with three objects and three stages. */
export type MediaRankProps = CompositionProps

const definition = {
  name: 'MediaRank',
  group: 'app-media',
  title: 'Ranking | Media planning',
  preset: ['rank'],
} as const

export function MediaRankView(props: MediaRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
