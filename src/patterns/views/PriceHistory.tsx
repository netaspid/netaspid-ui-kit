import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** History of price. Override the default label and options through props. */
export type PriceHistoryProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PriceHistory',
  group: 'shop',
  title: 'History of price',
  preset: ['scan', 'Cost', ['1240', '₽']],
} as const

export function PriceHistoryView(props: PriceHistoryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
