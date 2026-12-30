import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Time interval. Pass read and write samples with matching lengths. */
export type TimeRangeProps = ActionProps & SeriesProps

const definition = {
  name: 'TimeRange',
  group: 'advanced',
  title: 'Time interval',
}

export function TimeRangeView(props: TimeRangeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
