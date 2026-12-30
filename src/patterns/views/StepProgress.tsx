import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Stages of operation. Override the default label and options through props. */
export type StepProgressProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'StepProgress',
  group: 'feedback',
  title: 'Stages of operation',
  preset: ['steps', 'Export', ['Preparation', 'Assembly', 'Conservation']],
} as const

export function StepProgressView(props: StepProgressProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
