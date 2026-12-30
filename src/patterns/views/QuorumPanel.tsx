import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Voices of the cluster. Override the default label and options through props. */
export type QuorumPanelProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'QuorumPanel',
  group: 'infrastructure',
  title: 'Voices of the cluster',
  preset: ['team', 'Majority', ['Node A', 'Node B', 'Witness']],
} as const

export function QuorumPanelView(props: QuorumPanelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
