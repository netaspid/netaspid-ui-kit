import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Letter patterns. Override the default label and options through props. */
export type EmailTemplateProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'EmailTemplate',
  group: 'crm',
  title: 'Letter patterns',
  preset: ['menu', 'Correspondence', ['Meeting', 'Proposal', 'Outcome']],
} as const

export function EmailTemplateView(props: EmailTemplateProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
