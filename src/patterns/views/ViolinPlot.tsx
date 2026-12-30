import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Violin chart. Override the default label through props. */
export type ViolinPlotProps = ControlProps & LabelProps

const definition = {
  name: 'ViolinPlot',
  group: 'charts',
  title: 'Violin chart',
  preset: ['violin', 'Delay', []],
} as const

export function ViolinPlotView(props: ViolinPlotProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
