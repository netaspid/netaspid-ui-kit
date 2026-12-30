import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Production. Supply a profile with three objects and three stages. */
export type WorkshopRankProps = CompositionProps

const definition = {
  name: 'WorkshopRank',
  group: 'app-workshop',
  title: 'Ranking | Production',
  preset: ['rank'],
} as const

export function WorkshopRankView(props: WorkshopRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
