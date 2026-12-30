import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Production. Supply a profile with three objects and three stages. */
export type WorkshopKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'WorkshopKanbanLane',
  group: 'app-workshop',
  title: 'Queue | Production',
  preset: ['special1'],
} as const

export function WorkshopKanbanLaneView(props: WorkshopKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
