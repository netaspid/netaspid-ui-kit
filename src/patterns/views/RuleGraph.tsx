import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Visual graph of rules. Override the default label and options through props. */
export type RuleGraphProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RuleGraph',
  group: 'advanced',
  title: 'Visual graph of rules',
  preset: ['net', 'Rules', ['flow']],
} as const

export function RuleGraphView(props: RuleGraphProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
