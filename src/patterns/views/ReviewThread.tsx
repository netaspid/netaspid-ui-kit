import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Discussion of the block. */
export type ReviewThreadProps = ActionProps

const definition = {
  name: 'ReviewThread',
  group: 'patterns',
  title: 'Discussion of the block',
}

export function ReviewThreadView(props: ReviewThreadProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
