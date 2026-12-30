import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Steps of form. Override the default label and options through props. */
export type FormStepperProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FormStepper',
  group: 'forms',
  title: 'Steps of form',
  preset: ['wizard', 'Contact', ['Name', 'Role', 'Review']],
} as const

export function FormStepperView(props: FormStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
