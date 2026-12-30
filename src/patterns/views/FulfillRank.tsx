import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillRankProps = CompositionProps

const definition = {
  name: 'FulfillRank',
  group: 'app-fulfill',
  title: 'Ranking | Warehouse and equipment',
  preset: ['rank'],
} as const

export function FulfillRankView(props: FulfillRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
