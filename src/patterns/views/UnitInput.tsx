import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Size by unit. Override the default label and options through props. */
export type UnitInputProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'UnitInput',
  group: 'forms',
  title: 'Size by unit',
  preset: ['unit', 'Massa', ['85', 'kilogram']],
} as const

export function UnitInputView(props: UnitInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
