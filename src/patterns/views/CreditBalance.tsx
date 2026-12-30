import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Package balance. Override the default label and options through props. */
export type CreditBalanceProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CreditBalance',
  group: 'patterns',
  title: 'Package balance',
  preset: ['ring', 'Residue', ['58', '%']],
} as const

export function CreditBalanceView(props: CreditBalanceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
