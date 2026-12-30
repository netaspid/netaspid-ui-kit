import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Autoservice. Supply a profile with three objects and three stages. */
export type GarageRankProps = CompositionProps

const definition = {
  name: 'GarageRank',
  group: 'app-garage',
  title: 'Ranking | Autoservice',
  preset: ['rank'],
} as const

export function GarageRankView(props: GarageRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
