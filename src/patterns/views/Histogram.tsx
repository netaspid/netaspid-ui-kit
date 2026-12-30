import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Histogram. */
export type HistogramProps = ActionProps

const definition = {
  name: 'Histogram',
  group: 'charts',
  title: 'Histogram',
}

export function HistogramView(props: HistogramProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
