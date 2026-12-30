import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Error budget. Override the default label and options through props. */
export type ErrorBudgetProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ErrorBudget',
  group: 'monitoring',
  title: 'Error budget',
  preset: ['ring', 'Residue', ['31', '%']],
} as const

export function ErrorBudgetView(props: ErrorBudgetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
