import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Ratings and reviews. */
export type RatingBreakdownProps = ActionProps

const definition = {
  name: 'RatingBreakdown',
  group: 'shop',
  title: 'Ratings and reviews',
}

export function RatingBreakdownView(props: RatingBreakdownProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
