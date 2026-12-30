import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseRankProps = CompositionProps

const definition = {
  name: 'LicenseRank',
  group: 'app-license',
  title: 'Ranking | Subscriptions and licences',
  preset: ['rank'],
} as const

export function LicenseRankView(props: LicenseRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
