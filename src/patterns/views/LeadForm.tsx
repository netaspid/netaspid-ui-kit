import { PatternHost } from '../Pattern'
import type { StateProps } from '../contracts'
import { renderSection } from '../renderers'

/** Lead form. The change handler receives the submitted email address. */
export type LeadFormProps = StateProps<{ email: string }>

const definition = {
  name: 'LeadForm',
  group: 'landing',
  title: 'Lead form',
}

export function LeadFormView(props: LeadFormProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
