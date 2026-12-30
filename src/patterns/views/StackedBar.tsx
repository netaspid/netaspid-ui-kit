import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Cumulative columns. Pass read and write samples with matching lengths. */
export type StackedBarProps = ActionProps & SeriesProps

const definition = {
  name: 'StackedBar',
  group: 'charts',
  title: 'Cumulative columns',
}

export function StackedBarView(props: StackedBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
