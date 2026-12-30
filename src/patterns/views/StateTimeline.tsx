import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** History of states. */
export type StateTimelineProps = ActionProps

const definition = {
  name: 'StateTimeline',
  group: 'charts',
  title: 'History of states',
}

export function StateTimelineView(props: StateTimelineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
