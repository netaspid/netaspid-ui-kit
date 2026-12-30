import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Retry an operation. Override the default label and options through props. */
export type RetryPanelProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RetryPanel',
  group: 'feedback',
  title: 'Retry an operation',
  preset: ['retry', 'Synchronization failure', ['refresh']],
} as const

export function RetryPanelView(props: RetryPanelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
