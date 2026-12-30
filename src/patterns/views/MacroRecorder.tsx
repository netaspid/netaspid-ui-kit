import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Recording of macro-team. Override the default label and options through props. */
export type MacroRecorderProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MacroRecorder',
  group: 'advanced',
  title: 'Recording of macro-team',
  preset: ['steps', 'Steps', ['Recording', 'Pause', 'Save']],
} as const

export function MacroRecorderView(props: MacroRecorderProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
