import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** History of edits. Override the default label and options through props. */
export type UndoHistoryProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UndoHistory',
  group: 'advanced',
  title: 'History of edits',
  preset: ['history', 'Version', ['1', '2', '3', '4', '5']],
} as const

export function UndoHistoryView(props: UndoHistoryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
