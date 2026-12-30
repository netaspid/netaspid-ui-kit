import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** The amount of the check. Override the default label and options through props. */
export type ReceiptFieldProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ReceiptField',
  group: 'patterns',
  title: 'The amount of the check',
  preset: ['unit', 'Total', ['640', '₽']],
} as const

export function ReceiptFieldView(props: ReceiptFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
