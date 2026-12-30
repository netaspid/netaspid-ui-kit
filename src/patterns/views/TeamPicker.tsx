import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choosing teams. Override the default label and options through props. */
export type TeamPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TeamPicker',
  group: 'forms',
  title: 'Choosing teams',
  preset: ['multi', 'Participants', ['Design', 'Marketing', 'Engineers']],
} as const

export function TeamPickerView(props: TeamPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
