import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Lead sources. Override the default label and options through props. */
export type LeadSourceProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LeadSource',
  group: 'crm',
  title: 'Lead sources',
  preset: ['stacks', 'Marketing', ['Website', 'Meetings', 'Advertising']],
} as const

export function LeadSourceView(props: LeadSourceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
