import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Counter button. Override the default label and options through props. */
export type CounterButtonProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CounterButton',
  group: 'basic',
  title: 'Counter button',
  preset: ['qty', 'In a selection', ['bookmark']],
} as const

export function CounterButtonView(props: CounterButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
