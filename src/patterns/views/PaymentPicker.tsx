import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Payment method. Override the default label and options through props. */
export type PaymentPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PaymentPicker',
  group: 'shop',
  title: 'Payment method',
  preset: ['choice', 'Payment', ['Card', 'In receipt']],
} as const

export function PaymentPickerView(props: PaymentPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
