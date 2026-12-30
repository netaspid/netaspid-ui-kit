import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Task tiles. Override the default label and options through props. */
export type TaskTileProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TaskTile',
  group: 'patterns',
  title: 'Task tiles',
  preset: ['tasks', 'Website update', ['Prototype', 'Text', 'Review']],
} as const

export function TaskTileView(props: TaskTileProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
