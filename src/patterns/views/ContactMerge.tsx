import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Consolidation. Override the default label and options through props. */
export type ContactMergeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ContactMerge',
  group: 'crm',
  title: 'Consolidation',
  preset: ['diff', 'Company', ['Lighthouse', 'Lighthouse Plus']],
} as const

export function ContactMergeView(props: ContactMergeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
