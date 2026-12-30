import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Linear scales. */
export type BarGaugeProps = ActionProps

const definition = {
  name: 'BarGauge',
  group: 'charts',
  title: 'Linear scales',
}

export function BarGaugeView(props: BarGaugeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
