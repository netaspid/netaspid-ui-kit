import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Differences in values. Override the default label and options through props. */
export type NumericDeltaProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'NumericDelta',
  group: 'basic',
  title: 'Differences in values',
  preset: ['delta', 'Dynamics', ['3', '9', '16']],
} as const

export function NumericDeltaView(props: NumericDeltaProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
