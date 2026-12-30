import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardRankProps = CompositionProps

const definition = {
  name: 'OnboardRank',
  group: 'app-onboard',
  title: 'Ranking | Staff adaptation',
  preset: ['rank'],
} as const

export function OnboardRankView(props: OnboardRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
