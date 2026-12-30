import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Activity history. */
export type ActivityFeedProps = ActionProps

const definition = {
  name: 'ActivityFeed',
  group: 'patterns',
  title: 'Activity history',
}

export function ActivityFeedView(props: ActivityFeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
