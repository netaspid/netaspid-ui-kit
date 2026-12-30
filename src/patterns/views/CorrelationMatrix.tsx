import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Correlation. Override the default label through props. */
export type CorrelationMatrixProps = ControlProps & LabelProps

const definition = {
  name: 'CorrelationMatrix',
  group: 'charts',
  title: 'Correlation',
  preset: ['corr', 'Factors', []],
} as const

export function CorrelationMatrixView(props: CorrelationMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
