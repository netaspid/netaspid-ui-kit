import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Parking. Supply a profile with three objects and three stages. */
export type ParkingRankProps = CompositionProps

const definition = {
  name: 'ParkingRank',
  group: 'app-parking',
  title: 'Ranking | Parking',
  preset: ['rank'],
} as const

export function ParkingRankView(props: ParkingRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
