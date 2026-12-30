import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Transportation. Supply a profile with three objects and three stages. */
export type CargoRankProps = CompositionProps

const definition = {
  name: 'CargoRank',
  group: 'app-cargo',
  title: 'Ranking | Transportation',
  preset: ['rank'],
} as const

export function CargoRankView(props: CargoRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
