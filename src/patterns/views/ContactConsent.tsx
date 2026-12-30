import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Customer consent. Override the default label and options through props. */
export type ContactConsentProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ContactConsent',
  group: 'crm',
  title: 'Customer consent',
  preset: ['tri', 'Connection', ['Mail', 'Call', 'SMS']],
} as const

export function ContactConsentView(props: ContactConsentProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
