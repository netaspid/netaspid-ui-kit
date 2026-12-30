import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / On-site service. Supply a profile with three objects and three stages. */
export type FieldRankProps = CompositionProps

const definition = {
  name: 'FieldRank',
  group: 'app-field',
  title: 'Ranking | On-site service',
  preset: ['rank'],
} as const

export function FieldRankView(props: FieldRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
