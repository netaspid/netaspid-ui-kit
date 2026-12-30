import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** The history of the operation. Override the default label and options through props. */
export type AlertTimelineProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AlertTimeline',
  group: 'monitoring',
  title: 'The history of the operation',
  preset: ['history', 'One hour', ['10', '20', '30', '40', '50']],
} as const

export function AlertTimelineView(props: AlertTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
