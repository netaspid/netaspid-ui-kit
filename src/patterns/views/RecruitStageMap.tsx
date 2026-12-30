import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitStageMapProps = CompositionProps

const definition = {
  name: 'RecruitStageMap',
  group: 'app-recruit',
  title: 'Transition matrix | Staff selection',
  preset: ['matrix'],
} as const

export function RecruitStageMapView(props: RecruitStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
