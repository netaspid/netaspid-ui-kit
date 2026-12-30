import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Process editor. Override the default label and options through props. */
export type WorkflowBuilderProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WorkflowBuilder',
  group: 'advanced',
  title: 'Process editor',
  preset: ['path', 'Branch', ['Event', 'Filter conditions', 'Action']],
} as const

export function WorkflowBuilderView(props: WorkflowBuilderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
