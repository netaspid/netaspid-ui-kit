import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Type size. Override the default label and options through props. */
export type FontInspectorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'FontInspector',
  group: 'advanced',
  title: 'Type size',
  preset: ['range', 'Scope', ['16', 'px']],
} as const

export function FontInspectorView(props: FontInspectorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
