import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Micro-tumbs. Override the default label through props. */
export type SparkBarsProps = ControlProps & LabelProps

const definition = {
  name: 'SparkBars',
  group: 'charts',
  title: 'Micro-tumbs',
  preset: ['spark', 'Requests', []],
} as const

export function SparkBarsView(props: SparkBarsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
