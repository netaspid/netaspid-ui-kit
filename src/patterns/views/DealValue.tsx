import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Amount of transaction. Override the default label and options through props. */
export type DealValueProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DealValue',
  group: 'crm',
  title: 'Amount of transaction',
  preset: ['unit', 'Proposal', ['620000', '₽']],
} as const

export function DealValueView(props: DealValueProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
