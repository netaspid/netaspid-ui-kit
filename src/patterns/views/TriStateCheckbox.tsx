import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Three-position flag. Override the default label and options through props. */
export type TriStateCheckboxProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TriStateCheckbox',
  group: 'forms',
  title: 'Three-position flag',
  preset: ['tri', 'Access to departments', ['North', 'East', 'Centre']],
} as const

export function TriStateCheckboxView(props: TriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
