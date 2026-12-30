import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Call panel. Override the default label and options through props. */
export type CallPanelProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CallPanel',
  group: 'crm',
  title: 'Call panel',
  preset: ['person', 'Contact', ['Oleg Belov', 'Mira Lee', 'Jan Serov']],
} as const

export function CallPanelView(props: CallPanelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
