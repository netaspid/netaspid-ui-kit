import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Real estate. Supply a profile with three objects and three stages. */
export type EstateKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'EstateKanbanLane',
  group: 'app-estate',
  title: 'Queue | Real estate',
  preset: ['special1'],
} as const

export function EstateKanbanLaneView(props: EstateKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
