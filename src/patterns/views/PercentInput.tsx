import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Percentage field. Override the default label and options through props. */
export type PercentInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PercentInput',
  group: 'forms',
  title: 'Percentage field',
  preset: ['range', 'Share of expenditure', ['35', '%']],
} as const

export function PercentInputView(props: PercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
