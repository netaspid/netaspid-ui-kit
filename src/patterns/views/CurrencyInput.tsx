import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** The money field. Override the default label and options through props. */
export type CurrencyInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CurrencyInput',
  group: 'forms',
  title: 'The money field',
  preset: ['unit', 'Cost', ['2400', '₽']],
} as const

export function CurrencyInputView(props: CurrencyInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
