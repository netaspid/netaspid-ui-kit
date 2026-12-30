import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Budget time. Override the default label and options through props. */
export type TimeBudgetProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TimeBudget',
  group: 'patterns',
  title: 'Budget time',
  preset: ['range', 'Week', ['32', 'h']],
} as const

export function TimeBudgetView(props: TimeBudgetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
