import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicRankProps = CompositionProps

const definition = {
  name: 'ClinicRank',
  group: 'app-clinic',
  title: 'Ranking | Enrollment in the clinic',
  preset: ['rank'],
} as const

export function ClinicRankView(props: ClinicRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
