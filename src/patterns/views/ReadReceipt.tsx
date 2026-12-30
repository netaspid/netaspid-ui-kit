import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Viewed by participants. Override the default label and options through props. */
export type ReadReceiptProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ReadReceipt',
  group: 'patterns',
  title: 'Viewed by participants',
  preset: ['team', 'Read it', ['Anna Belova', 'Lev Orlov', 'Mira Lee']],
} as const

export function ReadReceiptView(props: ReadReceiptProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
