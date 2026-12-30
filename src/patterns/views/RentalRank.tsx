import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalRankProps = CompositionProps

const definition = {
  name: 'RentalRank',
  group: 'app-rental',
  title: 'Ranking | Rental of equipment',
  preset: ['rank'],
} as const

export function RentalRankView(props: RentalRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
