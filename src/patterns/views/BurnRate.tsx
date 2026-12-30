import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Budget expenditure speed. Override the default label and options through props. */
export type BurnRateProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BurnRate',
  group: 'monitoring',
  title: 'Budget expenditure speed',
  preset: ['scan', 'Multiplier', ['9', '×']],
} as const

export function BurnRateView(props: BurnRateProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
