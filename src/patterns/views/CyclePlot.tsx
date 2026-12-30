import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Seasonality. Override the default label through props. */
export type CyclePlotProps = ControlProps & LabelProps

const definition = {
  name: 'CyclePlot',
  group: 'charts',
  title: 'Seasonality',
  preset: ['cycle', 'Weekly', []],
} as const

export function CyclePlotView(props: CyclePlotProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
