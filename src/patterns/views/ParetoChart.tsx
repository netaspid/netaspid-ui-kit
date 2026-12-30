import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Accumulative share. Override the default label through props. */
export type ParetoChartProps = ControlProps & LabelProps

const definition = {
  name: 'ParetoChart',
  group: 'charts',
  title: 'Accumulative share',
  preset: ['pareto', 'Causes', []],
} as const

export function ParetoChartView(props: ParetoChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
