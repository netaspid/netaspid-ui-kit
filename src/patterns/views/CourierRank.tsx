import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierRankProps = CompositionProps

const definition = {
  name: 'CourierRank',
  group: 'app-courier',
  title: 'Ranking | Courier delivery',
  preset: ['rank'],
} as const

export function CourierRankView(props: CourierRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
