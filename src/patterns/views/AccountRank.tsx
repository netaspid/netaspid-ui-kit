import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Banking. Supply a profile with three objects and three stages. */
export type AccountRankProps = CompositionProps

const definition = {
  name: 'AccountRank',
  group: 'app-account',
  title: 'Ranking | Banking',
  preset: ['rank'],
} as const

export function AccountRankView(props: AccountRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
