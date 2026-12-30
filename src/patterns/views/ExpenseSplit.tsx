import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Breakdown of expenditures. Override the default label and options through props. */
export type ExpenseSplitProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ExpenseSplit',
  group: 'patterns',
  title: 'Breakdown of expenditures',
  preset: ['stacks', 'Estimates', ['Team', 'Techniques', 'Logistics']],
} as const

export function ExpenseSplitView(props: ExpenseSplitProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
