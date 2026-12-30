import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalRankProps = CompositionProps

const definition = {
  name: 'MunicipalRank',
  group: 'app-municipal',
  title: 'Ranking | Urban services',
  preset: ['rank'],
} as const

export function MunicipalRankView(props: MunicipalRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
