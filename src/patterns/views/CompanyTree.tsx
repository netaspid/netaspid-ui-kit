import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Client structure. Override the default label and options through props. */
export type CompanyTreeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CompanyTree',
  group: 'crm',
  title: 'Client structure',
  preset: ['hierarchy', 'Group', ['Holding', 'Retail', 'Logistics', 'Media']],
} as const

export function CompanyTreeView(props: CompanyTreeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
