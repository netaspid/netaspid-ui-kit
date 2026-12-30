import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Support. Supply a profile with three objects and three stages. */
export type SupportKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupportKanbanLane',
  group: 'app-support',
  title: 'Queue | Support',
  preset: ['special1'],
} as const

export function SupportKanbanLaneView(props: SupportKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
