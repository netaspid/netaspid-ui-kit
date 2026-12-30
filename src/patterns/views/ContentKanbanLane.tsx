import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Queue / Editorial. Supply a profile with three objects and three stages. */
export type ContentKanbanLaneProps = CompositionProps & NavigationProps

const definition = {
  name: 'ContentKanbanLane',
  group: 'app-content',
  title: 'Queue | Editorial',
  preset: ['special1'],
} as const

export function ContentKanbanLaneView(props: ContentKanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
