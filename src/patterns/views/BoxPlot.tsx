import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** A box with a mustache. */
export type BoxPlotProps = ActionProps

const definition = {
  name: 'BoxPlot',
  group: 'charts',
  title: 'A box with a mustache',
}

export function BoxPlotView(props: BoxPlotProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
