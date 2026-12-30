import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Pair of step buttons. Override the default label and options through props. */
export type StepperButtonProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'StepperButton',
  group: 'basic',
  title: 'Pair of step buttons',
  preset: ['qty', 'Copies', ['copy']],
} as const

export function StepperButtonView(props: StepperButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
