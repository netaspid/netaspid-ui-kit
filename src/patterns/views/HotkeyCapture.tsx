import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Recording the combination. Override the default label and options through props. */
export type HotkeyCaptureProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HotkeyCapture',
  group: 'advanced',
  title: 'Recording the combination',
  preset: ['key', 'Get to the task', ['Alt', 'G']],
} as const

export function HotkeyCaptureView(props: HotkeyCaptureProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
