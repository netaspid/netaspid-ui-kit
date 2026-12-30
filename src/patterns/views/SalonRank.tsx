import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Salons and services. Supply a profile with three objects and three stages. */
export type SalonRankProps = CompositionProps

const definition = {
  name: 'SalonRank',
  group: 'app-salon',
  title: 'Ranking | Salons and services',
  preset: ['rank'],
} as const

export function SalonRankView(props: SalonRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
