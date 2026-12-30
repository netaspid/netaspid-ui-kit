import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Sales quota. Override the default label and options through props. */
export type SalesTargetProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SalesTarget',
  group: 'crm',
  title: 'Sales quota',
  preset: ['ring', 'Implementation', ['82', '%']],
} as const

export function SalesTargetView(props: SalesTargetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
