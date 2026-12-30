import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Micrography. Pass read and write samples with matching lengths. */
export type SparklineProps = ActionProps & SeriesProps

const definition = {
  name: 'Sparkline',
  group: 'charts',
  title: 'Micrography',
}

export function SparklineView(props: SparklineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
