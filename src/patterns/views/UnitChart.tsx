import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** A piece diagram. Override the default label through props. */
export type UnitChartProps = ControlProps & LabelProps

const definition = {
  name: 'UnitChart',
  group: 'charts',
  title: 'A piece diagram',
  preset: ['unitChart', 'Subscriptions', []],
} as const

export function UnitChartView(props: UnitChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
