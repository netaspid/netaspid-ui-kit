import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Reconciling takes. */
export type DuplicateReviewProps = ActionProps

const definition = {
  name: 'DuplicateReview',
  group: 'crm',
  title: 'Reconciling takes',
}

export function DuplicateReviewView(props: DuplicateReviewProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
