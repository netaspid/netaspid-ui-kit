import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitRankProps = CompositionProps

const definition = {
  name: 'RecruitRank',
  group: 'app-recruit',
  title: 'Ranking | Staff selection',
  preset: ['rank'],
} as const

export function RecruitRankView(props: RecruitRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
