import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Printing. Supply a profile with three objects and three stages. */
export type PrintKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'PrintKanbanLane',
  group: 'app-print',
  title: 'Queue | Printing',
  preset: ['special1'],
} as const

export function PrintKanbanLaneView(props: PrintKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
