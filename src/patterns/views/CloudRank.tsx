import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudRankProps = CompositionProps

const definition = {
  name: 'CloudRank',
  group: 'app-cloud',
  title: 'Ranking | Cloud resources',
  preset: ['rank'],
} as const

export function CloudRankView(props: CloudRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
