import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumRankProps = CompositionProps

const definition = {
  name: 'MuseumRank',
  group: 'app-museum',
  title: 'Ranking | Museum funds',
  preset: ['rank'],
} as const

export function MuseumRankView(props: MuseumRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
