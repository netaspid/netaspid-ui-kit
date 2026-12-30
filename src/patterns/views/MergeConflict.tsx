import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Conflict resolution. Override the default label and options through props. */
export type MergeConflictProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MergeConflict',
  group: 'advanced',
  title: 'Conflict resolution',
  preset: ['choice', 'Record version', ['Local', 'From the server']],
} as const

export function MergeConflictView(props: MergeConflictProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
