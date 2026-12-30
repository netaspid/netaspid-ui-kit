import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Bank of Ports. Override the default label and options through props. */
export type PortBankProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PortBank',
  group: 'infrastructure',
  title: 'Bank of Ports',
  preset: ['matrix', 'Switch', ['port']],
} as const

export function PortBankView(props: PortBankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
