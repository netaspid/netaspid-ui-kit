import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Choice of country. Override the default label and options through props. */
export type CountryPickerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CountryPicker',
  group: 'forms',
  title: 'Choice of country',
  preset: ['select', 'Country', ['Russia', 'Kazakhstan', 'Armenia', 'Serbia', 'Georgia']],
} as const

export function CountryPickerView(props: CountryPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
