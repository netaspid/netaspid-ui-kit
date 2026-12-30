import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Financial review. Override the default label and options through props. */
export type FinanceOverviewProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FinanceOverview',
  group: 'templates',
  title: 'Financial review',
  preset: ['sheet', 'Expenses', ['Product', 'Office', 'Techniques']],
} as const

export function FinanceOverviewView(props: FinanceOverviewProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
