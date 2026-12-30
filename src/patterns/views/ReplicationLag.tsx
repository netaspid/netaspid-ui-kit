import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Backlog of the copy. Override the default label and options through props. */
export type ReplicationLagProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ReplicationLag',
  group: 'infrastructure',
  title: 'Backlog of the copy',
  preset: ['scan', 'Lag', ['23', 's']],
} as const

export function ReplicationLagView(props: ReplicationLagProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
