import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'MunicipalKanbanLane',
  group: 'app-municipal',
  title: 'Queue | Urban services',
  preset: ['special1'],
} as const

export function MunicipalKanbanLaneView(props: MunicipalKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
