import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Status of account. Override the default label and options through props. */
export type InvoiceStatusProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'InvoiceStatus',
  group: 'patterns',
  title: 'Status of account',
  preset: ['steps', 'Account 304', ['Created', 'Sent', 'Paid for']],
} as const

export function InvoiceStatusView(props: InvoiceStatusProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
