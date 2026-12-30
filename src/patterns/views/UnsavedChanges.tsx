import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Unsaved changes. Override the default label and options through props. */
export type UnsavedChangesProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UnsavedChanges',
  group: 'feedback',
  title: 'Unsaved changes',
  preset: ['confirm', 'Close down the editor', ['edit']],
} as const

export function UnsavedChangesView(props: UnsavedChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
