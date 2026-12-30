import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Cluster of nodes. Override the default label and options through props. */
export type ClusterTopologyProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ClusterTopology',
  group: 'infrastructure',
  title: 'Cluster of nodes',
  preset: ['net', 'Playground', ['server']],
} as const

export function ClusterTopologyView(props: ClusterTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
