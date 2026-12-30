import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Selection of intervals. Pass read and write samples with matching lengths. */
export type TimeBrushProps = ActionProps & SeriesProps

const definition = {
  name: 'TimeBrush',
  group: 'charts',
  title: 'Selection of intervals',
}

export function TimeBrushView(props: TimeBrushProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
