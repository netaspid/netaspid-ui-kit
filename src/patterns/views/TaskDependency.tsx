import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Dependence of tasks. Override the default label and options through props. */
export type TaskDependencyProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TaskDependency',
  group: 'patterns',
  title: 'Dependence of tasks',
  preset: ['net', 'Plan', ['board']],
} as const

export function TaskDependencyView(props: TaskDependencyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
