import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** History of photographs. Override the default label and options through props. */
export type SnapshotLineProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SnapshotLine',
  group: 'infrastructure',
  title: 'History of photographs',
  preset: ['history', 'Recovery points', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']],
} as const

export function SnapshotLineView(props: SnapshotLineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
