import { PatternHost } from '../Pattern'
import type { WidgetProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Threshold lines. Pass read and write samples with matching lengths. */
export type ThresholdsProps = WidgetProps & SeriesProps

const definition = {
  name: 'Thresholds',
  group: 'charts',
  title: 'Threshold lines',
}

export function ThresholdsView(props: ThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
