import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'RecruitKanbanLane',
  group: 'app-recruit',
  title: 'Queue | Staff selection',
  preset: ['special1'],
} as const

export function RecruitKanbanLaneView(props: RecruitKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
