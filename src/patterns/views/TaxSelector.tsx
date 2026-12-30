import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** A bet on a model. Override the default label and options through props. */
export type TaxSelectorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TaxSelector',
  group: 'patterns',
  title: 'A bet on a model',
  preset: ['select', 'Allowance', ['0 %', '5 %', '10 %', '15 %']],
} as const

export function TaxSelectorView(props: TaxSelectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
