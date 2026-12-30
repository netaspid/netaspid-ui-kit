import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Centre for background tasks. Override the default label and options through props. */
export type TaskCenterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TaskCenter',
  group: 'feedback',
  title: 'Centre for background tasks',
  preset: ['tasks', 'Processing', ['Synchronization', 'Indexation', 'Review']],
} as const

export function TaskCenterView(props: TaskCenterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
