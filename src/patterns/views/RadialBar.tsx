import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Radial columns. Override the default label through props. */
export type RadialBarProps = ControlProps & LabelProps

const definition = {
  name: 'RadialBar',
  group: 'charts',
  title: 'Radial columns',
  preset: ['radial', 'Sales channels', []],
} as const

export function RadialBarView(props: RadialBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
