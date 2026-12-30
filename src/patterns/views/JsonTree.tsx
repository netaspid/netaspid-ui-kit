import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Inspector JSON. Override the default label and options through props. */
export type JsonTreeProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'JsonTree',
  group: 'advanced',
  title: 'Inspector JSON',
  preset: ['hierarchy', 'response', ['data', 'items', 'meta', 'status']],
} as const

export function JsonTreeView(props: JsonTreeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
