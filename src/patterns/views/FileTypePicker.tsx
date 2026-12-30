import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** File format. Override the default label and options through props. */
export type FileTypePickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FileTypePicker',
  group: 'forms',
  title: 'File format',
  preset: ['select', 'Export', ['CSV', 'JSON', 'SVG', 'PDF']],
} as const

export function FileTypePickerView(props: FileTypePickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
