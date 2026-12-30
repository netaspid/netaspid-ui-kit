import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cable route. Override the default label and options through props. */
export type CableTraceProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CableTrace',
  group: 'infrastructure',
  title: 'Cable route',
  preset: ['path', 'Line A', ['Port 1', 'Patch panel', 'Node']],
} as const

export function CableTraceView(props: CableTraceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
