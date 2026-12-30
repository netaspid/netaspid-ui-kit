import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Funnel. Override the default label through props. */
export type FunnelChartProps = ControlProps & LabelProps

const definition = {
  name: 'FunnelChart',
  group: 'charts',
  title: 'Funnel',
  preset: ['funnel', 'Registration', []],
} as const

export function FunnelChartView(props: FunnelChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
