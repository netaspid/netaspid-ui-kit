import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Plaza mosaics. Override the default label through props. */
export type MosaicPlotProps = ControlProps & LabelProps

const definition = {
  name: 'MosaicPlot',
  group: 'charts',
  title: 'Plaza mosaics',
  preset: ['mosaic', 'Revenue', []],
} as const

export function MosaicPlotView(props: MosaicPlotProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
