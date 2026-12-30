import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Hotels. Supply a profile with three objects and three stages. */
export type HotelRankProps = CompositionProps

const definition = {
  name: 'HotelRank',
  group: 'app-hotel',
  title: 'Ranking | Hotels',
  preset: ['rank'],
} as const

export function HotelRankView(props: HotelRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
