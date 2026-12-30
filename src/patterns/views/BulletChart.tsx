import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Plan and fact. Override the default label through props. */
export type BulletChartProps = ControlProps & LabelProps

const definition = {
  name: 'BulletChart',
  group: 'charts',
  title: 'Plan and fact',
  preset: ['bullet', 'Volume of work', []],
} as const

export function BulletChartView(props: BulletChartProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
