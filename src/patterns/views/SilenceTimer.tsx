import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Silence time. Override the default label and options through props. */
export type SilenceTimerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SilenceTimer',
  group: 'monitoring',
  title: 'Silence time',
  preset: ['picker', 'Turn it off', ['15 min', '30 min', '1 hour', '1 daylight']],
} as const

export function SilenceTimerView(props: SilenceTimerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
