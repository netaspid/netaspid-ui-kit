import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Repair of machinery. Supply a profile with three objects and three stages. */
export type RepairKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'RepairKanbanLane',
  group: 'app-repair',
  title: 'Queue | Repair of machinery',
  preset: ['special1'],
} as const

export function RepairKanbanLaneView(props: RepairKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
