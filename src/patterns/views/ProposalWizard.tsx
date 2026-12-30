import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Commercial offer. Override the default label and options through props. */
export type ProposalWizardProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ProposalWizard',
  group: 'crm',
  title: 'Commercial offer',
  preset: ['wizard', 'New document', ['Client', 'Service', 'Done']],
} as const

export function ProposalWizardView(props: ProposalWizardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
