import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Negotiating. Supply a profile with three objects and three stages. */
export type MeetRankProps = CompositionProps

const definition = {
  name: 'MeetRank',
  group: 'app-meet',
  title: 'Ranking | Negotiating',
  preset: ['rank'],
} as const

export function MeetRankView(props: MeetRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
