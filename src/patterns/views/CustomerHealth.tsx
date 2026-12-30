import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Customer health. Override the default label and options through props. */
export type CustomerHealthProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CustomerHealth',
  group: 'crm',
  title: 'Customer health',
  preset: ['dial', 'Index', ['78', '%']],
} as const

export function CustomerHealthView(props: CustomerHealthProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
