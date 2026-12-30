import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Window buttons. Override the default label and options through props. */
export type WindowControlsProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'WindowControls',
  group: 'os',
  title: 'Window buttons',
  preset: ['tool', 'Window', ['minimize', 'maximize', 'close']],
} as const

export function WindowControlsView(props: WindowControlsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
