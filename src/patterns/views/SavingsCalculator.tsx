import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Calculation of savings. Override the default label and options through props. */
export type SavingsCalculatorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SavingsCalculator',
  group: 'landing',
  title: 'Calculation of savings',
  preset: ['range', 'Discount', ['25', '%']],
} as const

export function SavingsCalculatorView(props: SavingsCalculatorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
