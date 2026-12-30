import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsRankProps = CompositionProps

const definition = {
  name: 'ReturnsRank',
  group: 'app-returns',
  title: 'Ranking | Reverse logistics',
  preset: ['rank'],
} as const

export function ReturnsRankView(props: ReturnsRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
