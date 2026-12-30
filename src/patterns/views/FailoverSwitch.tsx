import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Active controller. Override the default label and options through props. */
export type FailoverSwitchProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FailoverSwitch',
  group: 'infrastructure',
  title: 'Active controller',
  preset: ['choice', 'Group A', ['Node 1', 'Node 2']],
} as const

export function FailoverSwitchView(props: FailoverSwitchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
