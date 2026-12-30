import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Translations. Supply a profile with three objects and three stages. */
export type LocaleRankProps = CompositionProps

const definition = {
  name: 'LocaleRank',
  group: 'app-locale',
  title: 'Ranking | Translations',
  preset: ['rank'],
} as const

export function LocaleRankView(props: LocaleRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
