import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Author of review. Override the default label and options through props. */
export type CustomerQuoteProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CustomerQuote',
  group: 'landing',
  title: 'Author of review',
  preset: ['person', 'Clients', ['Mira Lee', 'Jan Serov', 'Ilya Fomin']],
} as const

export function CustomerQuoteView(props: CustomerQuoteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
