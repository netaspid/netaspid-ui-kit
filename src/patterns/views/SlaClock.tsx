import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Application timer. Override the default label and options through props. */
export type SlaClockProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SlaClock',
  group: 'patterns',
  title: 'Application timer',
  preset: ['scan', 'Before I answer', ['24', 'min']],
} as const

export function SlaClockView(props: SlaClockProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
