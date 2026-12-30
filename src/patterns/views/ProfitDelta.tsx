import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Comparison of profits. Override the default label and options through props. */
export type ProfitDeltaProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProfitDelta',
  group: 'patterns',
  title: 'Comparison of profits',
  preset: ['compare', 'Period', ['Plan', 'Fact']],
} as const

export function ProfitDeltaView(props: ProfitDeltaProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
