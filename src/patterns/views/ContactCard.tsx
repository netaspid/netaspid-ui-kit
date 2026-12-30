import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Customer contact. */
export type ContactCardProps = ActionProps

const definition = {
  name: 'ContactCard',
  group: 'crm',
  title: 'Customer contact',
}

export function ContactCardView(props: ContactCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
