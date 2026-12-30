import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Matrix of errors. Override the default label through props. */
export type ConfusionMatrixProps = ControlProps & LabelProps

const definition = {
  name: 'ConfusionMatrix',
  group: 'charts',
  title: 'Matrix of errors',
  preset: ['confusion', 'Predictions', []],
} as const

export function ConfusionMatrixView(props: ConfusionMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
