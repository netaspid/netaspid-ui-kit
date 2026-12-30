import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Prediction fan. Override the default label through props. */
export type ForecastFanProps = ControlProps & LabelProps

const definition = {
  name: 'ForecastFan',
  group: 'charts',
  title: 'Prediction fan',
  preset: ['fan', 'Demand', []],
} as const

export function ForecastFanView(props: ForecastFanProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
