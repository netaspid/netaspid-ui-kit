import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderChart } from '../renderers'

/** Scale. */
export type GaugeProps = WidgetProps

const definition = {
  name: 'Gauge',
  group: 'charts',
  title: 'Scale',
}

export function GaugeView(props: GaugeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
