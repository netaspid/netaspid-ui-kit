import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Kanban’s path. Override the default label and options through props. */
export type KanbanLaneProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'KanbanLane',
  group: 'patterns',
  title: 'Kanban’s path',
  preset: ['reorder', 'At work', ['Collection', 'Comparison', 'Payment']],
} as const

export function KanbanLaneView(props: KanbanLaneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
