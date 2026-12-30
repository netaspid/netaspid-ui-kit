import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Development of software. Supply a profile with three objects and three stages. */
export type DevKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'DevKanbanLane',
  group: 'app-dev',
  title: 'Queue | Development of software',
  preset: ['special1'],
} as const

export function DevKanbanLaneView(props: DevKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
