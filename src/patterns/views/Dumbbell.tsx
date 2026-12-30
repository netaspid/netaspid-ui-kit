import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Comparison of two periods. Override the default label through props. */
export type DumbbellProps = ControlProps & LabelProps

const definition = {
  name: 'Dumbbell',
  group: 'charts',
  title: 'Comparison of two periods',
  preset: ['dumbbell', 'Results', []],
} as const

export function DumbbellView(props: DumbbellProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
