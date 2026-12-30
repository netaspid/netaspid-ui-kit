import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Value line. Override the default label and options through props. */
export type TokenFieldProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TokenField',
  group: 'forms',
  title: 'Value line',
  preset: ['tokens', 'Categories', ['Type', 'Mark']],
} as const

export function TokenFieldView(props: TokenFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
