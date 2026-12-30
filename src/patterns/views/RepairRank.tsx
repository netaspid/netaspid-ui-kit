import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairRankProps = CompositionProps

const definition = {
  name: 'RepairRank',
  group: 'app-repair',
  title: 'Ranking | Repair of machinery',
  preset: ['rank'],
} as const

export function RepairRankView(props: RepairRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
