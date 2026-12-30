import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Currency comparison. Override the default label and options through props. */
export type CurrencyPairProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CurrencyPair',
  group: 'patterns',
  title: 'Currency comparison',
  preset: ['compare', 'Index', ['CNY', 'USD']],
} as const

export function CurrencyPairView(props: CurrencyPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
