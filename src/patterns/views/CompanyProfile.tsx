import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Company profile. */
export type CompanyProfileProps = ActionProps

const definition = {
  name: 'CompanyProfile',
  group: 'crm',
  title: 'Company profile',
}

export function CompanyProfileView(props: CompanyProfileProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
