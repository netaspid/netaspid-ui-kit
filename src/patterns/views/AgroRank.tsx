import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroRankProps = CompositionProps

const definition = {
  name: 'AgroRank',
  group: 'app-agro',
  title: 'Ranking | Greenhouses',
  preset: ['rank'],
} as const

export function AgroRankView(props: AgroRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
