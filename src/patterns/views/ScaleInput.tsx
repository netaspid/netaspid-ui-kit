import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Input on a scale. Override the default label and options through props. */
export type ScaleInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'ScaleInput',
  group: 'forms',
  title: 'Input on a scale',
  preset: ['range', 'Coefficient', ['20', '%']],
} as const

export function ScaleInputView(props: ScaleInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
