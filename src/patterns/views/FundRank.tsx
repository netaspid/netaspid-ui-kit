import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Charity. Supply a profile with three objects and three stages. */
export type FundRankProps = CompositionProps

const definition = {
  name: 'FundRank',
  group: 'app-fund',
  title: 'Ranking | Charity',
  preset: ['rank'],
} as const

export function FundRankView(props: FundRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
