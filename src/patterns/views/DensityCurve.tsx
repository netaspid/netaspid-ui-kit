import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Density curve. Override the default label through props. */
export type DensityCurveProps = ControlProps & LabelProps

const definition = {
  name: 'DensityCurve',
  group: 'charts',
  title: 'Density curve',
  preset: ['density', 'Profitability', []],
} as const

export function DensityCurveView(props: DensityCurveProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
