import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Harmonization. */
export type ApprovalCardProps = ActionProps

const definition = {
  name: 'ApprovalCard',
  group: 'patterns',
  title: 'Harmonization',
}

export function ApprovalCardView(props: ApprovalCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
