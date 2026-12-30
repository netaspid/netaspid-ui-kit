import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Access to nodes. Override the default label and options through props. */
export type HostMappingProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HostMapping',
  group: 'infrastructure',
  title: 'Access to nodes',
  preset: ['matrix', 'Hosts', ['server']],
} as const

export function HostMappingView(props: HostMappingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
