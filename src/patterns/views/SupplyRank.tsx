import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Procurement. Supply a profile with three objects and three stages. */
export type SupplyRankProps = CompositionProps

const definition = {
  name: 'SupplyRank',
  group: 'app-supply',
  title: 'Ranking | Procurement',
  preset: ['rank'],
} as const

export function SupplyRankView(props: SupplyRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
