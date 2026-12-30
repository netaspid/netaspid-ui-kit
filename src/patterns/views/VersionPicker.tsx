import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choice of editorial selection. Override the default label and options through props. */
export type VersionPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'VersionPicker',
  group: 'patterns',
  title: 'Choice of editorial selection',
  preset: ['menu', 'File', ['v1.3', 'v1.2', 'v1.1']],
} as const

export function VersionPickerView(props: VersionPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
