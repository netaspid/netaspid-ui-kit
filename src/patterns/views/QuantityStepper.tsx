import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Step-by-step input. Override the default label and options through props. */
export type QuantityStepperProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'QuantityStepper',
  group: 'forms',
  title: 'Step-by-step input',
  preset: ['qty', 'Number of seats', ['users']],
} as const

export function QuantityStepperView(props: QuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
