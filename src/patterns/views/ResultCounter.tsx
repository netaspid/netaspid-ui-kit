import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Dynamic number. Override the default label and options through props. */
export type ResultCounterProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ResultCounter',
  group: 'landing',
  title: 'Dynamic number',
  preset: ['scan', 'Projects', ['128', 'pcs.']],
} as const

export function ResultCounterView(props: ResultCounterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
