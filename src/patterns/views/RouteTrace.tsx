import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Package route. Override the default label and options through props. */
export type RouteTraceProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'RouteTrace',
  group: 'infrastructure',
  title: 'Package route',
  preset: ['path', 'Gateway', ['edge-a', 'core', 'edge-b']],
} as const

export function RouteTraceView(props: RouteTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
