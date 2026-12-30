import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitStageRailProps = CompositionProps & NavigationProps

const definition = {
  name: 'RecruitStageRail',
  group: 'app-recruit',
  title: 'Transition | Staff selection',
  preset: ['special0'],
} as const

export function RecruitStageRailView(props: RecruitStageRailProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
