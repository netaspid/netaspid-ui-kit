import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Legend. Pass read and write samples with matching lengths. */
export type LegendProps = ActionProps & SeriesProps

const definition = {
  name: 'Legend',
  group: 'charts',
  title: 'Legend',
}

export function LegendView(props: LegendProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
