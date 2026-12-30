import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Concentric objectives. Override the default label through props. */
export type CircularProgressProps = ControlProps & LabelProps

const definition = {
  name: 'CircularProgress',
  group: 'charts',
  title: 'Concentric objectives',
  preset: ['concentric', 'Activity', []],
} as const

export function CircularProgressView(props: CircularProgressProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
