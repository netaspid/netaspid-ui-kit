import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Lida card. */
export type LeadCardProps = ActionProps

const definition = {
  name: 'LeadCard',
  group: 'crm',
  title: 'Lida card',
}

export function LeadCardView(props: LeadCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
