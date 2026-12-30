import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Price touches. Override the default label through props. */
export type OHLCProps = ControlProps & LabelProps

const definition = {
  name: 'OHLC',
  group: 'charts',
  title: 'Price touches',
  preset: ['ticks', 'Quotes', []],
} as const

export function OHLCView(props: OHLCProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
