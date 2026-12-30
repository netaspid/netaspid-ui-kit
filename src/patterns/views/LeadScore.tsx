import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Evaluation of interest. */
export type LeadScoreProps = ActionProps

const definition = {
  name: 'LeadScore',
  group: 'crm',
  title: 'Evaluation of interest',
}

export function LeadScoreView(props: LeadScoreProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
