import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Point matrix. Override the default label through props. */
export type DotMatrixProps = ControlProps & LabelProps

const definition = {
  name: 'DotMatrix',
  group: 'charts',
  title: 'Point matrix',
  preset: ['dots', 'Cohorts', []],
} as const

export function DotMatrixView(props: DotMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
