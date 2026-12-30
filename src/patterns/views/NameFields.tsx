import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Field of name. Override the default label through props. */
export type NameFieldsProps = ControlProps & LabelProps

const definition = {
  name: 'NameFields',
  group: 'forms',
  title: 'Field of name',
  preset: ['repeat', 'Names', []],
} as const

export function NameFieldsView(props: NameFieldsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
