import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Sports clubs. Supply a profile with three objects and three stages. */
export type SportRankProps = CompositionProps

const definition = {
  name: 'SportRank',
  group: 'app-sport',
  title: 'Ranking | Sports clubs',
  preset: ['rank'],
} as const

export function SportRankView(props: SportRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
