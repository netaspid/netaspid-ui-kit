import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Recurrence rule. Override the default label and options through props. */
export type RecurringRuleProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RecurringRule',
  group: 'patterns',
  title: 'Recurrence rule',
  preset: ['multi', 'Every week', ['Mon', 'Wed', 'Fri', 'Sun']],
} as const

export function RecurringRuleView(props: RecurringRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
