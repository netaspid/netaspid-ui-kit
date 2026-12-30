import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'OnboardKanbanLane',
  group: 'app-onboard',
  title: 'Queue | Staff adaptation',
  preset: ['special1'],
} as const

export function OnboardKanbanLaneView(props: OnboardKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
