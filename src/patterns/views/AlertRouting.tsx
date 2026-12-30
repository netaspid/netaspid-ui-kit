import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Alert channels. Override the default label and options through props. */
export type AlertRoutingProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AlertRouting',
  group: 'monitoring',
  title: 'Alert channels',
  preset: ['multi', 'On duty', ['Chat', 'Mail', 'SMS']],
} as const

export function AlertRoutingView(props: AlertRoutingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
