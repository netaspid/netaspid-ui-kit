import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Time series. Pass read and write samples with matching lengths. */
export type TimeSeriesProps = ActionProps & SeriesProps

const definition = {
  name: 'TimeSeries',
  group: 'charts',
  title: 'Time series',
}

export function TimeSeriesView(props: TimeSeriesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
