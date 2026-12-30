import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Term of payment. Override the default label and options through props. */
export type InstallmentPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'InstallmentPicker',
  group: 'shop',
  title: 'Term of payment',
  preset: ['choice', 'Payments', ['3 mo', '6 mo', '12 mo']],
} as const

export function InstallmentPickerView(props: InstallmentPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
