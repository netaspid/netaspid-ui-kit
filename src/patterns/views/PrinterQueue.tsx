import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Printing assignments. Override the default label and options through props. */
export type PrinterQueueProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PrinterQueue',
  group: 'os',
  title: 'Printing assignments',
  preset: ['reorder', 'Printer', ['Document', 'Account', 'Register']],
} as const

export function PrinterQueueView(props: PrinterQueueProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
